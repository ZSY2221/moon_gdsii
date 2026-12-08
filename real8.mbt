///|
/// Converts an unsigned integer right by `shift` with IEEE-754 round-to-nearest-even.
fn round_shift_right_even(val : UInt64, shift : Int32) -> UInt64 {
  if shift <= 0 {
    return val << -shift
  }
  if shift >= 64 {
    return 0UL
  }
  let q = val >> shift
  let half = 1UL << (shift - 1)
  let mask = (1UL << shift) - 1UL
  let rem = val & mask
  if rem > half || (rem == half && (q & 1UL) == 1UL) {
    q + 1UL
  } else {
    q
  }
}

///|
/// Decodes a 64-bit IBM System/360 Excess-64 hexadecimal floating-point value
/// (`REAL8`) given as an unsigned 64-bit integer into an IEEE-754 `Double`.
///
/// ```mbt check
/// test {
///   inspect(@gdsii.decode_real8_u64(0x4110_0000_0000_0000UL), content="1")
///   inspect(@gdsii.decode_real8_u64(0xC120_0000_0000_0000UL), content="-2")
/// }
/// ```
pub fn decode_real8_u64(bits : UInt64) -> Double {
  let sign = (bits >> 63) & 1UL
  let exp_ibm = ((bits >> 56) & 0x7FUL).to_int()
  let mant = bits & 0x00FF_FFFF_FFFF_FFFFUL
  if mant == 0UL {
    if sign == 1UL {
      return -0.0
    } else {
      return 0.0
    }
  }
  let msb_pos = 63 - mant.clz()
  let mut exp2 = 4 * (exp_ibm - 64) - 56 + msb_pos
  if exp2 > 1023 {
    let inf_bits = (sign << 63) | (0x7FFUL << 52)
    return inf_bits.reinterpret_as_double()
  }
  if exp2 >= -1022 {
    let shift = msb_pos - 52
    let mut sig = if shift >= 0 {
      round_shift_right_even(mant, shift)
    } else {
      mant << -shift
    }
    if sig >= 1UL << 53 {
      sig = sig >> 1
      exp2 = exp2 + 1
      if exp2 > 1023 {
        let inf_bits = (sign << 63) | (0x7FFUL << 52)
        return inf_bits.reinterpret_as_double()
      }
    }
    let ieee_exp = (exp2 + 1023).to_uint64()
    let frac = sig & 0x000F_FFFF_FFFF_FFFFUL
    let out = (sign << 63) | (ieee_exp << 52) | frac
    return out.reinterpret_as_double()
  }
  if exp2 >= -1075 {
    // Subnormal range for IEEE-754 double: value = mant * 2^(exp2 - msb_pos)
    // Output subnormal represents integer * 2^-1074, so total right shift:
    let shift = msb_pos - exp2 - 1074
    let sig = round_shift_right_even(mant, shift)
    if sig == 0UL {
      return if sign == 1UL { -0.0 } else { 0.0 }
    }
    if sig >= 1UL << 52 {
      // Rounded up to minimum normal (exp = 1)
      let out = (sign << 63) | (1UL << 52) | (sig & 0x000F_FFFF_FFFF_FFFFUL)
      return out.reinterpret_as_double()
    }
    let out = (sign << 63) | sig
    return out.reinterpret_as_double()
  }
  if sign == 1UL {
    -0.0
  } else {
    0.0
  }
}

///|
/// Decodes an 8-byte big-endian IBM `REAL8` slice into an IEEE-754 `Double`.
pub fn decode_real8(bytes : BytesView) -> Double raise GdsError {
  if bytes.length() != 8 {
    raise GdsError::InvalidPayloadLength(
      "REAL8 requires 8 bytes, got " + bytes.length().to_string(),
    )
  }
  let mut u = 0UL
  for i = 0; i < 8; i = i + 1 {
    u = (u << 8) | bytes[i].to_uint64()
  }
  decode_real8_u64(u)
}

///|
/// Decodes a legacy 4-byte big-endian IBM `REAL4` slice into `Double`.
pub fn decode_real4(bytes : BytesView) -> Double raise GdsError {
  if bytes.length() != 4 {
    raise GdsError::InvalidPayloadLength(
      "REAL4 requires 4 bytes, got " + bytes.length().to_string(),
    )
  }
  let mut u32 = 0UL
  for i = 0; i < 4; i = i + 1 {
    u32 = (u32 << 8) | bytes[i].to_uint64()
  }
  let sign = (u32 >> 31) & 1UL
  let exp_ibm = (u32 >> 24) & 0x7FUL
  let mant24 = u32 & 0x00FF_FFFFUL
  if mant24 == 0UL {
    return if sign == 1UL { -0.0 } else { 0.0 }
  }
  let u64 = (sign << 63) | (exp_ibm << 56) | (mant24 << 32)
  decode_real8_u64(u64)
}

///|
/// Encodes an IEEE-754 `Double` into a 64-bit IBM System/360 Excess-64
/// hexadecimal floating-point bit pattern (`REAL8`).
///
/// ```mbt check
/// test {
///   inspect(@gdsii.encode_real8_u64(1.0), content="4688247212092686336")
///   inspect(@gdsii.encode_real8_u64(0.0), content="0")
/// }
/// ```
pub fn encode_real8_u64(value : Double) -> UInt64 raise GdsError {
  if !value.is_finite() {
    raise GdsError::InvalidFloat(
      "Cannot encode non-finite Double into GDSII REAL8",
    )
  }
  if value == 0.0 {
    return 0UL
  }
  let bits = value.reinterpret_as_uint64()
  let sign = (bits >> 63) & 1UL
  let ieee_exp = ((bits >> 52) & 0x7FFUL).to_int()
  let frac = bits & 0x000F_FFFF_FFFF_FFFFUL
  let mut exp2 = 0
  let mut sig = 0UL
  if ieee_exp == 0 {
    // Subnormal double: integer value = frac * 2^-1074
    if frac == 0UL {
      return 0UL
    }
    let msb = 63 - frac.clz()
    sig = frac << (52 - msb)
    exp2 = msb - 1074
  } else {
    sig = (1UL << 52) | frac
    exp2 = ieee_exp - 1023
  }
  // Represent sig * 2^(exp2 - 52) as (mant / 2^56) * 16^e
  // Let k = exp2 + 1. We choose e such that 4*e - 3 <= exp2 + 1 <= 4*e.
  let k = exp2 + 1
  let rem = (k % 4 + 4) % 4
  let (e, sr) = if rem == 0 { (k / 4, 0) } else { ((k - rem) / 4 + 1, 4 - rem) }
  let e_ibm = e + 64
  if e_ibm > 127 {
    raise GdsError::Real8Overflow(value)
  }
  let mut mant = sig << (3 - sr)
  if e_ibm < 0 {
    let shift_down = 4 * -e_ibm
    if shift_down >= 57 {
      return 0UL
    }
    mant = round_shift_right_even(mant, shift_down)
    if mant == 0UL {
      return 0UL
    }
    return (sign << 63) | mant
  }
  (sign << 63) | (e_ibm.to_uint64() << 56) | mant
}

///|
/// Encodes an IEEE-754 `Double` into an 8-byte big-endian IBM `REAL8` buffer.
pub fn encode_real8(value : Double) -> Bytes raise GdsError {
  let u = encode_real8_u64(value)
  let arr : Array[Byte] = Array(capacity=8)
  for i = 0; i < 8; i = i + 1 {
    let shift = (7 - i) * 8
    arr.push(((u >> shift) & 0xFFUL).to_byte())
  }
  Bytes::from_array(arr)
}
