var $reinterpret_view = new DataView(new ArrayBuffer(8));
function $i64_reinterpret_f64(a) {
  $reinterpret_view.setBigUint64(0, BigInt.asUintN(64, a), false);
  return $reinterpret_view.getFloat64(0, false);
}
function _M0TPC28internal7strconv9FloatInfo(param0, param1, param2) {
  this.mantissa_bits = param0;
  this.exponent_bits = param1;
  this.bias = param2;
}
function _M0DTPC14json4Json4Null() {}
_M0DTPC14json4Json4Null.prototype.$tag = 0;
var _M0DTPC14json4Json4Null__ = new _M0DTPC14json4Json4Null();
function _M0DTPC14json4Json4True() {}
_M0DTPC14json4Json4True.prototype.$tag = 1;
var _M0DTPC14json4Json4True__ = new _M0DTPC14json4Json4True();
function _M0DTPC14json4Json5False() {}
_M0DTPC14json4Json5False.prototype.$tag = 2;
var _M0DTPC14json4Json5False__ = new _M0DTPC14json4Json5False();
function _M0DTPC14json4Json6Number(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json4Json6Number.prototype.$tag = 3;
function _M0DTPC14json4Json6String(param0) {
  this._0 = param0;
}
_M0DTPC14json4Json6String.prototype.$tag = 4;
function _M0DTPC14json4Json5Array(param0) {
  this._0 = param0;
}
_M0DTPC14json4Json5Array.prototype.$tag = 5;
function _M0DTPC14json4Json6Object(param0) {
  this._0 = param0;
}
_M0DTPC14json4Json6Object.prototype.$tag = 6;
function _M0TP27ZSY22215gdsii9Timestamp(param0, param1, param2, param3, param4, param5) {
  this.year = param0;
  this.month = param1;
  this.day = param2;
  this.hour = param3;
  this.minute = param4;
  this.second = param5;
}
function _M0TP27ZSY22215gdsii11Transform2D(param0, param1, param2, param3, param4, param5) {
  this.a = param0;
  this.b = param1;
  this.tx = param2;
  this.c = param3;
  this.d = param4;
  this.ty = param5;
}
function _M0TPB5ArrayGyE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
function _M0DTPB6ResultGURPB3MapGsRPC14json4JsonERP27ZSY22215gdsii10GdsLibraryEsE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGURPB3MapGsRPC14json4JsonERP27ZSY22215gdsii10GdsLibraryEsE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGURPB3MapGsRPC14json4JsonERP27ZSY22215gdsii10GdsLibraryEsE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGURPB3MapGsRPC14json4JsonERP27ZSY22215gdsii10GdsLibraryEsE2Ok.prototype.$tag = 1;
function _M0DTPC16option6OptionGdE4None() {}
_M0DTPC16option6OptionGdE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGdE4None__ = new _M0DTPC16option6OptionGdE4None();
function _M0DTPC16option6OptionGdE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGdE4Some.prototype.$tag = 1;
function $oob() {
  throw new Error("Index out of bounds");
}
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
function _M0TPB13StringBuilder(param0) {
  this.val = param0;
}
var _M0FPB12random__seed = () => {
  const cryptoObj = globalThis.crypto;
  if (cryptoObj != null && typeof cryptoObj.getRandomValues === "function") {
    try {
      const array = new Uint32Array(1);
      cryptoObj.getRandomValues(array);
      return array[0] | 0; // Convert to signed 32
    } catch (_) {
      // The host refuses Web Crypto here, e.g. Workers at module load
    }
  }
  return Math.floor(Math.random() * 0x100000000) | 0; // Fallback to Math.random
};
function _M0TPB6Hasher(param0) {
  this.acc = param0;
}
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
var _M0FPB20uint__to__string__js = (x, radix) => {
  return (x >>> 0).toString(radix);
};
function _M0TPB4IterGUsRPC14json4JsonEE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
function _M0TPB9ArrayViewGkE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function $makebytes(a, b) {
  const arr = new Uint8Array(a);
  if (b !== 0) {
    arr.fill(b);
  }
  return arr;
}
function _M0TPB5ArrayGRP27ZSY22215gdsii16LayerDensityStatE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGiE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGdE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGORP27ZSY22215gdsii4BBoxE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB8MutLocalGiE(param0) {
  this.val = param0;
}
function _M0TPB9ArrayViewGsE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGRPC15debug13ContentParensE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB3MapGsRPC14json4JsonE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGsiE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGibE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGsbE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGUiiEiE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGUiiEdE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGUssEbE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGUiiEbE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB5EntryGsRPC14json4JsonE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGUiiERPB5ArrayGUiRP27ZSY22215gdsii4BBoxEEE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsiE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGUiiERPB5ArrayGRP27ZSY22215gdsii11FlatPolygonEE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGibE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRPB5ArrayGsEE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsbE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRP27ZSY22215gdsii7GdsCellE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGUiiEiE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGUiiEdE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGUssEbE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGUiiEbE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGUiiERP27ZSY22215gdsii4BBoxE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGUiiERPB5ArrayGiEE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB8MutLocalGORPB5EntryGsRPC14json4JsonEE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGORPB5EntryGUiiEiEE(param0) {
  this.val = param0;
}
var $bytes_literal$0 = new Uint8Array();
function _M0TPB12MutArrayViewGUiiEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB12MutArrayViewGdE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB9ArrayViewGRPC16string10StringViewE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPC15float17FloatingDecimal32(param0, param1) {
  this.mantissa = param0;
  this.exponent = param1;
}
function $i32_reinterpret_f32(a) {
  $reinterpret_view.setFloat32(0, a, true);
  return $reinterpret_view.getInt32(0, true);
}
function _M0TPC16buffer6Buffer(param0, param1) {
  this.data = param0;
  this.len = param1;
}
function _M0TPB9ArrayViewGyE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0DTPC16result6ResultGuRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC15error5Error44ZSY2221_2fgdsii_2eGdsError_2eTruncatedHeader(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error44ZSY2221_2fgdsii_2eGdsError_2eTruncatedHeader.prototype.$tag = 19;
function _M0DTPC15error5Error48ZSY2221_2fgdsii_2eGdsError_2eInvalidRecordLength(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error48ZSY2221_2fgdsii_2eGdsError_2eInvalidRecordLength.prototype.$tag = 18;
function _M0DTPC15error5Error45ZSY2221_2fgdsii_2eGdsError_2eTruncatedPayload(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error45ZSY2221_2fgdsii_2eGdsError_2eTruncatedPayload.prototype.$tag = 17;
function _M0DTPC15error5Error44ZSY2221_2fgdsii_2eGdsError_2eInvalidDataType(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error44ZSY2221_2fgdsii_2eGdsError_2eInvalidDataType.prototype.$tag = 16;
function _M0DTPC15error5Error45ZSY2221_2fgdsii_2eGdsError_2eUnexpectedRecord(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error45ZSY2221_2fgdsii_2eGdsError_2eUnexpectedRecord.prototype.$tag = 15;
function _M0DTPC15error5Error50ZSY2221_2fgdsii_2eGdsError_2eMissingRequiredRecord(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error50ZSY2221_2fgdsii_2eGdsError_2eMissingRequiredRecord.prototype.$tag = 14;
function _M0DTPC15error5Error49ZSY2221_2fgdsii_2eGdsError_2eInvalidPayloadLength(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error49ZSY2221_2fgdsii_2eGdsError_2eInvalidPayloadLength.prototype.$tag = 13;
function _M0DTPC15error5Error41ZSY2221_2fgdsii_2eGdsError_2eInvalidFloat(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error41ZSY2221_2fgdsii_2eGdsError_2eInvalidFloat.prototype.$tag = 12;
function _M0DTPC15error5Error42ZSY2221_2fgdsii_2eGdsError_2eReal8Overflow(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error42ZSY2221_2fgdsii_2eGdsError_2eReal8Overflow.prototype.$tag = 11;
function _M0DTPC15error5Error41ZSY2221_2fgdsii_2eGdsError_2eInvalidAscii(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error41ZSY2221_2fgdsii_2eGdsError_2eInvalidAscii.prototype.$tag = 10;
function _M0DTPC15error5Error44ZSY2221_2fgdsii_2eGdsError_2eCyclicReference(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error44ZSY2221_2fgdsii_2eGdsError_2eCyclicReference.prototype.$tag = 9;
function _M0DTPC15error5Error46ZSY2221_2fgdsii_2eGdsError_2eDanglingReference(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error46ZSY2221_2fgdsii_2eGdsError_2eDanglingReference.prototype.$tag = 8;
function _M0DTPC15error5Error44ZSY2221_2fgdsii_2eGdsError_2eInvalidGeometry(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error44ZSY2221_2fgdsii_2eGdsError_2eInvalidGeometry.prototype.$tag = 7;
function _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar.prototype.$tag = 6;
function _M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof() {}
_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof.prototype.$tag = 5;
var _M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__ = new _M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof();
function _M0DTPC15error5Error54moonbitlang_2fcore_2fjson_2eParseError_2eInvalidNumber(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error54moonbitlang_2fcore_2fjson_2eParseError_2eInvalidNumber.prototype.$tag = 4;
function _M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eInvalidIdentEscape(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eInvalidIdentEscape.prototype.$tag = 3;
function _M0DTPC15error5Error53moonbitlang_2fcore_2fjson_2eParseError_2eDuplicateKey(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error53moonbitlang_2fcore_2fjson_2eParseError_2eDuplicateKey.prototype.$tag = 2;
function _M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eDepthLimitExceeded() {}
_M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eDepthLimitExceeded.prototype.$tag = 1;
var _M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eDepthLimitExceeded__ = new _M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eDepthLimitExceeded();
function _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGdRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGdRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0TPC28internal7strconv6Number(param0, param1, param2, param3) {
  this.exponent = param0;
  this.mantissa = param1;
  this.negative = param2;
  this.many_digits = param3;
}
function _M0DTPC16result6ResultGdRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPC15error5ErrorE2Ok.prototype.$tag = 1;
function $i64_clz(a) {
  a = BigInt.asUintN(64, a);
  if (a === 0n) return 64;
  const hi = Number(a >> 32n);
  if (hi !== 0) {
    return Math.clz32(hi);
  }
  return 32 + Math.clz32(Number(a & 0xffffffffn));
}
function _M0TPC28internal7strconv12EiselProduct(param0, param1) {
  this.lo = param0;
  this.hi = param1;
}
function _M0TPC28internal7strconv7Decimal(param0, param1, param2, param3, param4, param5) {
  this.digits = param0;
  this.digits_num = param1;
  this.decimal_point = param2;
  this.negative = param3;
  this.truncated = param4;
  this.overflowed = param5;
}
function _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok.prototype.$tag = 1;
function $f64_convert_i64_u(a) {
  return Number(a);
}
function _M0TPC14json8Position(param0, param1) {
  this.line = param0;
  this.column = param1;
}
function _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGiRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function $f64_convert_i64(a) {
  return Number(BigInt.asIntN(64, a));
}
function _M0TPC14json11LexedNumber(param0, param1) {
  this.repr = param0;
  this.value = param1;
}
function _M0TPC14json14JsonNumberScan(param0, param1, param2, param3, param4) {
  this.negative = param0;
  this.is_integer = param1;
  this.mantissa = param2;
  this.exponent = param3;
  this.many_digits = param4;
}
function _M0TPC14json12ParseContext(param0, param1, param2, param3, param4) {
  this.offset = param0;
  this.input = param1;
  this.end_offset = param2;
  this.reject_duplicate_keys = param3;
  this.preserve_number_repr = param4;
}
function _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0TPB5ArrayGRPC14json4JsonE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB9ArrayViewGUsRPC14json4JsonEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGRPC14json10WriteFrameE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC14json10WriteFrame5Array(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json10WriteFrame5Array.prototype.$tag = 0;
function _M0DTPC14json10WriteFrame6Object(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json10WriteFrame6Object.prototype.$tag = 1;
function _M0TPB5ArrayGRPC15debug4ReprE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC15debug4Repr7UnitLit() {}
_M0DTPC15debug4Repr7UnitLit.prototype.$tag = 0;
function _M0DTPC15debug4Repr7Integer(param0) {
  this._0 = param0;
}
_M0DTPC15debug4Repr7Integer.prototype.$tag = 1;
function _M0DTPC15debug4Repr9DoubleLit(param0) {
  this._0 = param0;
}
_M0DTPC15debug4Repr9DoubleLit.prototype.$tag = 2;
function _M0DTPC15debug4Repr8FloatLit(param0) {
  this._0 = param0;
}
_M0DTPC15debug4Repr8FloatLit.prototype.$tag = 3;
function _M0DTPC15debug4Repr7BoolLit(param0) {
  this._0 = param0;
}
_M0DTPC15debug4Repr7BoolLit.prototype.$tag = 4;
function _M0DTPC15debug4Repr7CharLit(param0) {
  this._0 = param0;
}
_M0DTPC15debug4Repr7CharLit.prototype.$tag = 5;
function _M0DTPC15debug4Repr9StringLit(param0) {
  this._0 = param0;
}
_M0DTPC15debug4Repr9StringLit.prototype.$tag = 6;
function _M0DTPC15debug4Repr5Tuple(param0) {
  this._0 = param0;
}
_M0DTPC15debug4Repr5Tuple.prototype.$tag = 7;
function _M0DTPC15debug4Repr5Array(param0) {
  this._0 = param0;
}
_M0DTPC15debug4Repr5Array.prototype.$tag = 8;
function _M0DTPC15debug4Repr6Record(param0) {
  this._0 = param0;
}
_M0DTPC15debug4Repr6Record.prototype.$tag = 9;
function _M0DTPC15debug4Repr4Enum(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15debug4Repr4Enum.prototype.$tag = 10;
function _M0DTPC15debug4Repr3Map(param0) {
  this._0 = param0;
}
_M0DTPC15debug4Repr3Map.prototype.$tag = 11;
function _M0DTPC15debug4Repr11RecordField(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15debug4Repr11RecordField.prototype.$tag = 12;
function _M0DTPC15debug4Repr14EnumLabeledArg(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15debug4Repr14EnumLabeledArg.prototype.$tag = 13;
function _M0DTPC15debug4Repr6Opaque(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15debug4Repr6Opaque.prototype.$tag = 14;
function _M0DTPC15debug4Repr7Literal(param0) {
  this._0 = param0;
}
_M0DTPC15debug4Repr7Literal.prototype.$tag = 15;
function _M0DTPC15debug4Repr8MapEntry(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15debug4Repr8MapEntry.prototype.$tag = 16;
function _M0DTPC15debug4Repr7Omitted() {}
_M0DTPC15debug4Repr7Omitted.prototype.$tag = 17;
var _M0DTPC15debug4Repr7Omitted__ = new _M0DTPC15debug4Repr7Omitted();
function _M0TPC15debug13ContentParens(param0, param1) {
  this.size = param0;
  this.lines = param1;
}
function _M0TPC15debug7Content(param0, param1, param2) {
  this.size = param0;
  this.lines = param1;
  this.needs_parens = param2;
}
function _M0TPB5ArrayGRPC16string10StringViewE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGUOsRPC15debug4ReprEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP27ZSY22215gdsii5Point(param0, param1) {
  this.x = param0;
  this.y = param1;
}
function _M0TP27ZSY22215gdsii6PointF(param0, param1) {
  this.x = param0;
  this.y = param1;
}
function _M0TP27ZSY22215gdsii4BBox(param0, param1, param2, param3) {
  this.min_x = param0;
  this.min_y = param1;
  this.max_x = param2;
  this.max_y = param3;
}
function _M0TP27ZSY22215gdsii6Strans(param0, param1, param2) {
  this.reflection_x = param0;
  this.abs_mag = param1;
  this.abs_angle = param2;
}
function _M0TP27ZSY22215gdsii16TextPresentation(param0, param1, param2) {
  this.font = param0;
  this.vertical = param1;
  this.horizontal = param2;
}
function _M0TP27ZSY22215gdsii8Property(param0, param1) {
  this.attr = param0;
  this.value = param1;
}
function _M0TP27ZSY22215gdsii8Boundary(param0, param1, param2, param3, param4, param5) {
  this.layer = param0;
  this.datatype = param1;
  this.points = param2;
  this.elflags = param3;
  this.plex = param4;
  this.properties = param5;
}
function _M0TPB5ArrayGRP27ZSY22215gdsii8PropertyE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP27ZSY22215gdsii5PointE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP27ZSY22215gdsii4Path(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
  this.layer = param0;
  this.datatype = param1;
  this.path_type = param2;
  this.width = param3;
  this.bgn_extn = param4;
  this.end_extn = param5;
  this.points = param6;
  this.elflags = param7;
  this.plex = param8;
  this.properties = param9;
}
function _M0TP27ZSY22215gdsii4Sref(param0, param1, param2, param3, param4, param5, param6, param7) {
  this.sname = param0;
  this.strans = param1;
  this.mag = param2;
  this.angle = param3;
  this.origin = param4;
  this.elflags = param5;
  this.plex = param6;
  this.properties = param7;
}
function _M0TP27ZSY22215gdsii4Aref(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
  this.sname = param0;
  this.strans = param1;
  this.mag = param2;
  this.angle = param3;
  this.cols = param4;
  this.rows = param5;
  this.origin = param6;
  this.col_end = param7;
  this.row_end = param8;
  this.elflags = param9;
  this.plex = param10;
  this.properties = param11;
}
function _M0TP27ZSY22215gdsii4Text(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
  this.layer = param0;
  this.texttype = param1;
  this.presentation = param2;
  this.path_type = param3;
  this.width = param4;
  this.strans = param5;
  this.mag = param6;
  this.angle = param7;
  this.origin = param8;
  this.text = param9;
  this.elflags = param10;
  this.plex = param11;
  this.properties = param12;
}
function _M0TP27ZSY22215gdsii3Box(param0, param1, param2, param3, param4, param5) {
  this.layer = param0;
  this.boxtype = param1;
  this.points = param2;
  this.elflags = param3;
  this.plex = param4;
  this.properties = param5;
}
function _M0TP27ZSY22215gdsii4Node(param0, param1, param2, param3, param4, param5) {
  this.layer = param0;
  this.nodetype = param1;
  this.points = param2;
  this.elflags = param3;
  this.plex = param4;
  this.properties = param5;
}
function _M0TP27ZSY22215gdsii7GdsCell(param0, param1, param2, param3) {
  this.name = param0;
  this.creation_time = param1;
  this.mod_time = param2;
  this.elements = param3;
}
function _M0TPB5ArrayGRP27ZSY22215gdsii10GdsElementE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP27ZSY22215gdsii10GdsLibrary(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
  this.version = param0;
  this.name = param1;
  this.mod_time = param2;
  this.access_time = param3;
  this.user_unit_per_dbu = param4;
  this.meters_per_dbu = param5;
  this.reflibs = param6;
  this.fonts = param7;
  this.attrtable = param8;
  this.generations = param9;
  this.cells = param10;
}
function _M0TPB5ArrayGRP27ZSY22215gdsii7GdsCellE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTP27ZSY22215gdsii10GdsElement8Boundary(param0) {
  this._0 = param0;
}
_M0DTP27ZSY22215gdsii10GdsElement8Boundary.prototype.$tag = 0;
function _M0DTP27ZSY22215gdsii10GdsElement4Path(param0) {
  this._0 = param0;
}
_M0DTP27ZSY22215gdsii10GdsElement4Path.prototype.$tag = 1;
function _M0DTP27ZSY22215gdsii10GdsElement4Sref(param0) {
  this._0 = param0;
}
_M0DTP27ZSY22215gdsii10GdsElement4Sref.prototype.$tag = 2;
function _M0DTP27ZSY22215gdsii10GdsElement4Aref(param0) {
  this._0 = param0;
}
_M0DTP27ZSY22215gdsii10GdsElement4Aref.prototype.$tag = 3;
function _M0DTP27ZSY22215gdsii10GdsElement4Text(param0) {
  this._0 = param0;
}
_M0DTP27ZSY22215gdsii10GdsElement4Text.prototype.$tag = 4;
function _M0DTP27ZSY22215gdsii10GdsElement3Box(param0) {
  this._0 = param0;
}
_M0DTP27ZSY22215gdsii10GdsElement3Box.prototype.$tag = 5;
function _M0DTP27ZSY22215gdsii10GdsElement4Node(param0) {
  this._0 = param0;
}
_M0DTP27ZSY22215gdsii10GdsElement4Node.prototype.$tag = 6;
function _M0DTPC16option6OptionGOiE4None() {}
_M0DTPC16option6OptionGOiE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGOiE4None__ = new _M0DTPC16option6OptionGOiE4None();
function _M0DTPC16option6OptionGOiE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGOiE4Some.prototype.$tag = 1;
function _M0DTPC16option6OptionGORP27ZSY22215gdsii16TextPresentationE4None() {}
_M0DTPC16option6OptionGORP27ZSY22215gdsii16TextPresentationE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGORP27ZSY22215gdsii16TextPresentationE4None__ = new _M0DTPC16option6OptionGORP27ZSY22215gdsii16TextPresentationE4None();
function _M0DTPC16option6OptionGORP27ZSY22215gdsii16TextPresentationE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGORP27ZSY22215gdsii16TextPresentationE4Some.prototype.$tag = 1;
function _M0DTPC16option6OptionGORP27ZSY22215gdsii6StransE4None() {}
_M0DTPC16option6OptionGORP27ZSY22215gdsii6StransE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGORP27ZSY22215gdsii6StransE4None__ = new _M0DTPC16option6OptionGORP27ZSY22215gdsii6StransE4None();
function _M0DTPC16option6OptionGORP27ZSY22215gdsii6StransE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGORP27ZSY22215gdsii6StransE4Some.prototype.$tag = 1;
function _M0DTPC16option6OptionGOsE4None() {}
_M0DTPC16option6OptionGOsE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGOsE4None__ = new _M0DTPC16option6OptionGOsE4None();
function _M0DTPC16option6OptionGOsE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGOsE4Some.prototype.$tag = 1;
function _M0DTPC16result6ResultGmRP27ZSY22215gdsii8GdsErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGmRP27ZSY22215gdsii8GdsErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGmRP27ZSY22215gdsii8GdsErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGmRP27ZSY22215gdsii8GdsErrorE2Ok.prototype.$tag = 1;
function $f64_reinterpret_i64(a) {
  $reinterpret_view.setFloat64(0, a, false);
  return BigInt.asUintN(64, $reinterpret_view.getBigUint64(0, false));
}
function _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok.prototype.$tag = 1;
function _M0DTP27ZSY22215gdsii10RecordType6Header() {}
_M0DTP27ZSY22215gdsii10RecordType6Header.prototype.$tag = 0;
var _M0DTP27ZSY22215gdsii10RecordType6Header__ = new _M0DTP27ZSY22215gdsii10RecordType6Header();
function _M0DTP27ZSY22215gdsii10RecordType6BgnLib() {}
_M0DTP27ZSY22215gdsii10RecordType6BgnLib.prototype.$tag = 1;
var _M0DTP27ZSY22215gdsii10RecordType6BgnLib__ = new _M0DTP27ZSY22215gdsii10RecordType6BgnLib();
function _M0DTP27ZSY22215gdsii10RecordType7LibName() {}
_M0DTP27ZSY22215gdsii10RecordType7LibName.prototype.$tag = 2;
var _M0DTP27ZSY22215gdsii10RecordType7LibName__ = new _M0DTP27ZSY22215gdsii10RecordType7LibName();
function _M0DTP27ZSY22215gdsii10RecordType5Units() {}
_M0DTP27ZSY22215gdsii10RecordType5Units.prototype.$tag = 3;
var _M0DTP27ZSY22215gdsii10RecordType5Units__ = new _M0DTP27ZSY22215gdsii10RecordType5Units();
function _M0DTP27ZSY22215gdsii10RecordType6EndLib() {}
_M0DTP27ZSY22215gdsii10RecordType6EndLib.prototype.$tag = 4;
var _M0DTP27ZSY22215gdsii10RecordType6EndLib__ = new _M0DTP27ZSY22215gdsii10RecordType6EndLib();
function _M0DTP27ZSY22215gdsii10RecordType6BgnStr() {}
_M0DTP27ZSY22215gdsii10RecordType6BgnStr.prototype.$tag = 5;
var _M0DTP27ZSY22215gdsii10RecordType6BgnStr__ = new _M0DTP27ZSY22215gdsii10RecordType6BgnStr();
function _M0DTP27ZSY22215gdsii10RecordType7StrName() {}
_M0DTP27ZSY22215gdsii10RecordType7StrName.prototype.$tag = 6;
var _M0DTP27ZSY22215gdsii10RecordType7StrName__ = new _M0DTP27ZSY22215gdsii10RecordType7StrName();
function _M0DTP27ZSY22215gdsii10RecordType6EndStr() {}
_M0DTP27ZSY22215gdsii10RecordType6EndStr.prototype.$tag = 7;
var _M0DTP27ZSY22215gdsii10RecordType6EndStr__ = new _M0DTP27ZSY22215gdsii10RecordType6EndStr();
function _M0DTP27ZSY22215gdsii10RecordType8Boundary() {}
_M0DTP27ZSY22215gdsii10RecordType8Boundary.prototype.$tag = 8;
var _M0DTP27ZSY22215gdsii10RecordType8Boundary__ = new _M0DTP27ZSY22215gdsii10RecordType8Boundary();
function _M0DTP27ZSY22215gdsii10RecordType4Path() {}
_M0DTP27ZSY22215gdsii10RecordType4Path.prototype.$tag = 9;
var _M0DTP27ZSY22215gdsii10RecordType4Path__ = new _M0DTP27ZSY22215gdsii10RecordType4Path();
function _M0DTP27ZSY22215gdsii10RecordType4Sref() {}
_M0DTP27ZSY22215gdsii10RecordType4Sref.prototype.$tag = 10;
var _M0DTP27ZSY22215gdsii10RecordType4Sref__ = new _M0DTP27ZSY22215gdsii10RecordType4Sref();
function _M0DTP27ZSY22215gdsii10RecordType4Aref() {}
_M0DTP27ZSY22215gdsii10RecordType4Aref.prototype.$tag = 11;
var _M0DTP27ZSY22215gdsii10RecordType4Aref__ = new _M0DTP27ZSY22215gdsii10RecordType4Aref();
function _M0DTP27ZSY22215gdsii10RecordType4Text() {}
_M0DTP27ZSY22215gdsii10RecordType4Text.prototype.$tag = 12;
var _M0DTP27ZSY22215gdsii10RecordType4Text__ = new _M0DTP27ZSY22215gdsii10RecordType4Text();
function _M0DTP27ZSY22215gdsii10RecordType5Layer() {}
_M0DTP27ZSY22215gdsii10RecordType5Layer.prototype.$tag = 13;
var _M0DTP27ZSY22215gdsii10RecordType5Layer__ = new _M0DTP27ZSY22215gdsii10RecordType5Layer();
function _M0DTP27ZSY22215gdsii10RecordType8Datatype() {}
_M0DTP27ZSY22215gdsii10RecordType8Datatype.prototype.$tag = 14;
var _M0DTP27ZSY22215gdsii10RecordType8Datatype__ = new _M0DTP27ZSY22215gdsii10RecordType8Datatype();
function _M0DTP27ZSY22215gdsii10RecordType5Width() {}
_M0DTP27ZSY22215gdsii10RecordType5Width.prototype.$tag = 15;
var _M0DTP27ZSY22215gdsii10RecordType5Width__ = new _M0DTP27ZSY22215gdsii10RecordType5Width();
function _M0DTP27ZSY22215gdsii10RecordType2Xy() {}
_M0DTP27ZSY22215gdsii10RecordType2Xy.prototype.$tag = 16;
var _M0DTP27ZSY22215gdsii10RecordType2Xy__ = new _M0DTP27ZSY22215gdsii10RecordType2Xy();
function _M0DTP27ZSY22215gdsii10RecordType5EndEl() {}
_M0DTP27ZSY22215gdsii10RecordType5EndEl.prototype.$tag = 17;
var _M0DTP27ZSY22215gdsii10RecordType5EndEl__ = new _M0DTP27ZSY22215gdsii10RecordType5EndEl();
function _M0DTP27ZSY22215gdsii10RecordType5Sname() {}
_M0DTP27ZSY22215gdsii10RecordType5Sname.prototype.$tag = 18;
var _M0DTP27ZSY22215gdsii10RecordType5Sname__ = new _M0DTP27ZSY22215gdsii10RecordType5Sname();
function _M0DTP27ZSY22215gdsii10RecordType6ColRow() {}
_M0DTP27ZSY22215gdsii10RecordType6ColRow.prototype.$tag = 19;
var _M0DTP27ZSY22215gdsii10RecordType6ColRow__ = new _M0DTP27ZSY22215gdsii10RecordType6ColRow();
function _M0DTP27ZSY22215gdsii10RecordType8TextNode() {}
_M0DTP27ZSY22215gdsii10RecordType8TextNode.prototype.$tag = 20;
var _M0DTP27ZSY22215gdsii10RecordType8TextNode__ = new _M0DTP27ZSY22215gdsii10RecordType8TextNode();
function _M0DTP27ZSY22215gdsii10RecordType4Node() {}
_M0DTP27ZSY22215gdsii10RecordType4Node.prototype.$tag = 21;
var _M0DTP27ZSY22215gdsii10RecordType4Node__ = new _M0DTP27ZSY22215gdsii10RecordType4Node();
function _M0DTP27ZSY22215gdsii10RecordType8TextType() {}
_M0DTP27ZSY22215gdsii10RecordType8TextType.prototype.$tag = 22;
var _M0DTP27ZSY22215gdsii10RecordType8TextType__ = new _M0DTP27ZSY22215gdsii10RecordType8TextType();
function _M0DTP27ZSY22215gdsii10RecordType12Presentation() {}
_M0DTP27ZSY22215gdsii10RecordType12Presentation.prototype.$tag = 23;
var _M0DTP27ZSY22215gdsii10RecordType12Presentation__ = new _M0DTP27ZSY22215gdsii10RecordType12Presentation();
function _M0DTP27ZSY22215gdsii10RecordType7Spacing() {}
_M0DTP27ZSY22215gdsii10RecordType7Spacing.prototype.$tag = 24;
var _M0DTP27ZSY22215gdsii10RecordType7Spacing__ = new _M0DTP27ZSY22215gdsii10RecordType7Spacing();
function _M0DTP27ZSY22215gdsii10RecordType14AsciiStringRec() {}
_M0DTP27ZSY22215gdsii10RecordType14AsciiStringRec.prototype.$tag = 25;
var _M0DTP27ZSY22215gdsii10RecordType14AsciiStringRec__ = new _M0DTP27ZSY22215gdsii10RecordType14AsciiStringRec();
function _M0DTP27ZSY22215gdsii10RecordType6Strans() {}
_M0DTP27ZSY22215gdsii10RecordType6Strans.prototype.$tag = 26;
var _M0DTP27ZSY22215gdsii10RecordType6Strans__ = new _M0DTP27ZSY22215gdsii10RecordType6Strans();
function _M0DTP27ZSY22215gdsii10RecordType3Mag() {}
_M0DTP27ZSY22215gdsii10RecordType3Mag.prototype.$tag = 27;
var _M0DTP27ZSY22215gdsii10RecordType3Mag__ = new _M0DTP27ZSY22215gdsii10RecordType3Mag();
function _M0DTP27ZSY22215gdsii10RecordType5Angle() {}
_M0DTP27ZSY22215gdsii10RecordType5Angle.prototype.$tag = 28;
var _M0DTP27ZSY22215gdsii10RecordType5Angle__ = new _M0DTP27ZSY22215gdsii10RecordType5Angle();
function _M0DTP27ZSY22215gdsii10RecordType8UInteger() {}
_M0DTP27ZSY22215gdsii10RecordType8UInteger.prototype.$tag = 29;
var _M0DTP27ZSY22215gdsii10RecordType8UInteger__ = new _M0DTP27ZSY22215gdsii10RecordType8UInteger();
function _M0DTP27ZSY22215gdsii10RecordType7UString() {}
_M0DTP27ZSY22215gdsii10RecordType7UString.prototype.$tag = 30;
var _M0DTP27ZSY22215gdsii10RecordType7UString__ = new _M0DTP27ZSY22215gdsii10RecordType7UString();
function _M0DTP27ZSY22215gdsii10RecordType7RefLibs() {}
_M0DTP27ZSY22215gdsii10RecordType7RefLibs.prototype.$tag = 31;
var _M0DTP27ZSY22215gdsii10RecordType7RefLibs__ = new _M0DTP27ZSY22215gdsii10RecordType7RefLibs();
function _M0DTP27ZSY22215gdsii10RecordType5Fonts() {}
_M0DTP27ZSY22215gdsii10RecordType5Fonts.prototype.$tag = 32;
var _M0DTP27ZSY22215gdsii10RecordType5Fonts__ = new _M0DTP27ZSY22215gdsii10RecordType5Fonts();
function _M0DTP27ZSY22215gdsii10RecordType8PathType() {}
_M0DTP27ZSY22215gdsii10RecordType8PathType.prototype.$tag = 33;
var _M0DTP27ZSY22215gdsii10RecordType8PathType__ = new _M0DTP27ZSY22215gdsii10RecordType8PathType();
function _M0DTP27ZSY22215gdsii10RecordType11Generations() {}
_M0DTP27ZSY22215gdsii10RecordType11Generations.prototype.$tag = 34;
var _M0DTP27ZSY22215gdsii10RecordType11Generations__ = new _M0DTP27ZSY22215gdsii10RecordType11Generations();
function _M0DTP27ZSY22215gdsii10RecordType9AttrTable() {}
_M0DTP27ZSY22215gdsii10RecordType9AttrTable.prototype.$tag = 35;
var _M0DTP27ZSY22215gdsii10RecordType9AttrTable__ = new _M0DTP27ZSY22215gdsii10RecordType9AttrTable();
function _M0DTP27ZSY22215gdsii10RecordType9StypTable() {}
_M0DTP27ZSY22215gdsii10RecordType9StypTable.prototype.$tag = 36;
var _M0DTP27ZSY22215gdsii10RecordType9StypTable__ = new _M0DTP27ZSY22215gdsii10RecordType9StypTable();
function _M0DTP27ZSY22215gdsii10RecordType7StrType() {}
_M0DTP27ZSY22215gdsii10RecordType7StrType.prototype.$tag = 37;
var _M0DTP27ZSY22215gdsii10RecordType7StrType__ = new _M0DTP27ZSY22215gdsii10RecordType7StrType();
function _M0DTP27ZSY22215gdsii10RecordType7ElFlags() {}
_M0DTP27ZSY22215gdsii10RecordType7ElFlags.prototype.$tag = 38;
var _M0DTP27ZSY22215gdsii10RecordType7ElFlags__ = new _M0DTP27ZSY22215gdsii10RecordType7ElFlags();
function _M0DTP27ZSY22215gdsii10RecordType5ElKey() {}
_M0DTP27ZSY22215gdsii10RecordType5ElKey.prototype.$tag = 39;
var _M0DTP27ZSY22215gdsii10RecordType5ElKey__ = new _M0DTP27ZSY22215gdsii10RecordType5ElKey();
function _M0DTP27ZSY22215gdsii10RecordType8LinkType() {}
_M0DTP27ZSY22215gdsii10RecordType8LinkType.prototype.$tag = 40;
var _M0DTP27ZSY22215gdsii10RecordType8LinkType__ = new _M0DTP27ZSY22215gdsii10RecordType8LinkType();
function _M0DTP27ZSY22215gdsii10RecordType8LinkKeys() {}
_M0DTP27ZSY22215gdsii10RecordType8LinkKeys.prototype.$tag = 41;
var _M0DTP27ZSY22215gdsii10RecordType8LinkKeys__ = new _M0DTP27ZSY22215gdsii10RecordType8LinkKeys();
function _M0DTP27ZSY22215gdsii10RecordType8NodeType() {}
_M0DTP27ZSY22215gdsii10RecordType8NodeType.prototype.$tag = 42;
var _M0DTP27ZSY22215gdsii10RecordType8NodeType__ = new _M0DTP27ZSY22215gdsii10RecordType8NodeType();
function _M0DTP27ZSY22215gdsii10RecordType8PropAttr() {}
_M0DTP27ZSY22215gdsii10RecordType8PropAttr.prototype.$tag = 43;
var _M0DTP27ZSY22215gdsii10RecordType8PropAttr__ = new _M0DTP27ZSY22215gdsii10RecordType8PropAttr();
function _M0DTP27ZSY22215gdsii10RecordType9PropValue() {}
_M0DTP27ZSY22215gdsii10RecordType9PropValue.prototype.$tag = 44;
var _M0DTP27ZSY22215gdsii10RecordType9PropValue__ = new _M0DTP27ZSY22215gdsii10RecordType9PropValue();
function _M0DTP27ZSY22215gdsii10RecordType3Box() {}
_M0DTP27ZSY22215gdsii10RecordType3Box.prototype.$tag = 45;
var _M0DTP27ZSY22215gdsii10RecordType3Box__ = new _M0DTP27ZSY22215gdsii10RecordType3Box();
function _M0DTP27ZSY22215gdsii10RecordType7BoxType() {}
_M0DTP27ZSY22215gdsii10RecordType7BoxType.prototype.$tag = 46;
var _M0DTP27ZSY22215gdsii10RecordType7BoxType__ = new _M0DTP27ZSY22215gdsii10RecordType7BoxType();
function _M0DTP27ZSY22215gdsii10RecordType4Plex() {}
_M0DTP27ZSY22215gdsii10RecordType4Plex.prototype.$tag = 47;
var _M0DTP27ZSY22215gdsii10RecordType4Plex__ = new _M0DTP27ZSY22215gdsii10RecordType4Plex();
function _M0DTP27ZSY22215gdsii10RecordType7BgnExtn() {}
_M0DTP27ZSY22215gdsii10RecordType7BgnExtn.prototype.$tag = 48;
var _M0DTP27ZSY22215gdsii10RecordType7BgnExtn__ = new _M0DTP27ZSY22215gdsii10RecordType7BgnExtn();
function _M0DTP27ZSY22215gdsii10RecordType7EndExtn() {}
_M0DTP27ZSY22215gdsii10RecordType7EndExtn.prototype.$tag = 49;
var _M0DTP27ZSY22215gdsii10RecordType7EndExtn__ = new _M0DTP27ZSY22215gdsii10RecordType7EndExtn();
function _M0DTP27ZSY22215gdsii10RecordType7TapeNum() {}
_M0DTP27ZSY22215gdsii10RecordType7TapeNum.prototype.$tag = 50;
var _M0DTP27ZSY22215gdsii10RecordType7TapeNum__ = new _M0DTP27ZSY22215gdsii10RecordType7TapeNum();
function _M0DTP27ZSY22215gdsii10RecordType8TapeCode() {}
_M0DTP27ZSY22215gdsii10RecordType8TapeCode.prototype.$tag = 51;
var _M0DTP27ZSY22215gdsii10RecordType8TapeCode__ = new _M0DTP27ZSY22215gdsii10RecordType8TapeCode();
function _M0DTP27ZSY22215gdsii10RecordType8StrClass() {}
_M0DTP27ZSY22215gdsii10RecordType8StrClass.prototype.$tag = 52;
var _M0DTP27ZSY22215gdsii10RecordType8StrClass__ = new _M0DTP27ZSY22215gdsii10RecordType8StrClass();
function _M0DTP27ZSY22215gdsii10RecordType8Reserved() {}
_M0DTP27ZSY22215gdsii10RecordType8Reserved.prototype.$tag = 53;
var _M0DTP27ZSY22215gdsii10RecordType8Reserved__ = new _M0DTP27ZSY22215gdsii10RecordType8Reserved();
function _M0DTP27ZSY22215gdsii10RecordType6Format() {}
_M0DTP27ZSY22215gdsii10RecordType6Format.prototype.$tag = 54;
var _M0DTP27ZSY22215gdsii10RecordType6Format__ = new _M0DTP27ZSY22215gdsii10RecordType6Format();
function _M0DTP27ZSY22215gdsii10RecordType4Mask() {}
_M0DTP27ZSY22215gdsii10RecordType4Mask.prototype.$tag = 55;
var _M0DTP27ZSY22215gdsii10RecordType4Mask__ = new _M0DTP27ZSY22215gdsii10RecordType4Mask();
function _M0DTP27ZSY22215gdsii10RecordType8EndMasks() {}
_M0DTP27ZSY22215gdsii10RecordType8EndMasks.prototype.$tag = 56;
var _M0DTP27ZSY22215gdsii10RecordType8EndMasks__ = new _M0DTP27ZSY22215gdsii10RecordType8EndMasks();
function _M0DTP27ZSY22215gdsii10RecordType10LibDirSize() {}
_M0DTP27ZSY22215gdsii10RecordType10LibDirSize.prototype.$tag = 57;
var _M0DTP27ZSY22215gdsii10RecordType10LibDirSize__ = new _M0DTP27ZSY22215gdsii10RecordType10LibDirSize();
function _M0DTP27ZSY22215gdsii10RecordType7SrfName() {}
_M0DTP27ZSY22215gdsii10RecordType7SrfName.prototype.$tag = 58;
var _M0DTP27ZSY22215gdsii10RecordType7SrfName__ = new _M0DTP27ZSY22215gdsii10RecordType7SrfName();
function _M0DTP27ZSY22215gdsii10RecordType8LibSecur() {}
_M0DTP27ZSY22215gdsii10RecordType8LibSecur.prototype.$tag = 59;
var _M0DTP27ZSY22215gdsii10RecordType8LibSecur__ = new _M0DTP27ZSY22215gdsii10RecordType8LibSecur();
function _M0DTP27ZSY22215gdsii10RecordType7Unknown(param0) {
  this._0 = param0;
}
_M0DTP27ZSY22215gdsii10RecordType7Unknown.prototype.$tag = 60;
function _M0DTP27ZSY22215gdsii13RecordPayload5Empty() {}
_M0DTP27ZSY22215gdsii13RecordPayload5Empty.prototype.$tag = 0;
var _M0DTP27ZSY22215gdsii13RecordPayload5Empty__ = new _M0DTP27ZSY22215gdsii13RecordPayload5Empty();
function _M0DTP27ZSY22215gdsii13RecordPayload8BitArray(param0) {
  this._0 = param0;
}
_M0DTP27ZSY22215gdsii13RecordPayload8BitArray.prototype.$tag = 1;
function _M0DTP27ZSY22215gdsii13RecordPayload5Int2s(param0) {
  this._0 = param0;
}
_M0DTP27ZSY22215gdsii13RecordPayload5Int2s.prototype.$tag = 2;
function _M0DTP27ZSY22215gdsii13RecordPayload5Int4s(param0) {
  this._0 = param0;
}
_M0DTP27ZSY22215gdsii13RecordPayload5Int4s.prototype.$tag = 3;
function _M0DTP27ZSY22215gdsii13RecordPayload6Real8s(param0) {
  this._0 = param0;
}
_M0DTP27ZSY22215gdsii13RecordPayload6Real8s.prototype.$tag = 4;
function _M0DTP27ZSY22215gdsii13RecordPayload5Ascii(param0) {
  this._0 = param0;
}
_M0DTP27ZSY22215gdsii13RecordPayload5Ascii.prototype.$tag = 5;
function _M0DTPC16result6ResultGzRP27ZSY22215gdsii8GdsErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGzRP27ZSY22215gdsii8GdsErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGzRP27ZSY22215gdsii8GdsErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGzRP27ZSY22215gdsii8GdsErrorE2Ok.prototype.$tag = 1;
function _M0DTP27ZSY22215gdsii8DataType6NoData() {}
_M0DTP27ZSY22215gdsii8DataType6NoData.prototype.$tag = 0;
var _M0DTP27ZSY22215gdsii8DataType6NoData__ = new _M0DTP27ZSY22215gdsii8DataType6NoData();
function _M0DTP27ZSY22215gdsii8DataType8BitArray() {}
_M0DTP27ZSY22215gdsii8DataType8BitArray.prototype.$tag = 1;
var _M0DTP27ZSY22215gdsii8DataType8BitArray__ = new _M0DTP27ZSY22215gdsii8DataType8BitArray();
function _M0DTP27ZSY22215gdsii8DataType4Int2() {}
_M0DTP27ZSY22215gdsii8DataType4Int2.prototype.$tag = 2;
var _M0DTP27ZSY22215gdsii8DataType4Int2__ = new _M0DTP27ZSY22215gdsii8DataType4Int2();
function _M0DTP27ZSY22215gdsii8DataType4Int4() {}
_M0DTP27ZSY22215gdsii8DataType4Int4.prototype.$tag = 3;
var _M0DTP27ZSY22215gdsii8DataType4Int4__ = new _M0DTP27ZSY22215gdsii8DataType4Int4();
function _M0DTP27ZSY22215gdsii8DataType5Real4() {}
_M0DTP27ZSY22215gdsii8DataType5Real4.prototype.$tag = 4;
var _M0DTP27ZSY22215gdsii8DataType5Real4__ = new _M0DTP27ZSY22215gdsii8DataType5Real4();
function _M0DTP27ZSY22215gdsii8DataType5Real8() {}
_M0DTP27ZSY22215gdsii8DataType5Real8.prototype.$tag = 5;
var _M0DTP27ZSY22215gdsii8DataType5Real8__ = new _M0DTP27ZSY22215gdsii8DataType5Real8();
function _M0DTP27ZSY22215gdsii8DataType11AsciiString() {}
_M0DTP27ZSY22215gdsii8DataType11AsciiString.prototype.$tag = 6;
var _M0DTP27ZSY22215gdsii8DataType11AsciiString__ = new _M0DTP27ZSY22215gdsii8DataType11AsciiString();
function _M0DTP27ZSY22215gdsii8DataType7Unknown(param0) {
  this._0 = param0;
}
_M0DTP27ZSY22215gdsii8DataType7Unknown.prototype.$tag = 7;
function _M0DTPC16result6ResultGdRP27ZSY22215gdsii8GdsErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRP27ZSY22215gdsii8GdsErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGdRP27ZSY22215gdsii8GdsErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRP27ZSY22215gdsii8GdsErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP27ZSY22215gdsii13RecordPayloadRP27ZSY22215gdsii8GdsErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP27ZSY22215gdsii13RecordPayloadRP27ZSY22215gdsii8GdsErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP27ZSY22215gdsii13RecordPayloadRP27ZSY22215gdsii8GdsErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP27ZSY22215gdsii13RecordPayloadRP27ZSY22215gdsii8GdsErrorE2Ok.prototype.$tag = 1;
function _M0TPC15bytes9BytesView(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP27ZSY22215gdsii13StreamScanner(param0, param1, param2, param3) {
  this.pending = param0;
  this.pos = param1;
  this.total_bytes_consumed = param2;
  this.seen_endlib = param3;
}
function _M0DTPC16result6ResultGORP27ZSY22215gdsii6RecordRP27ZSY22215gdsii8GdsErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORP27ZSY22215gdsii6RecordRP27ZSY22215gdsii8GdsErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORP27ZSY22215gdsii6RecordRP27ZSY22215gdsii8GdsErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORP27ZSY22215gdsii6RecordRP27ZSY22215gdsii8GdsErrorE2Ok.prototype.$tag = 1;
function _M0TP27ZSY22215gdsii6Record(param0, param1, param2, param3, param4) {
  this.record_type = param0;
  this.data_type = param1;
  this.payload = param2;
  this.byte_offset = param3;
  this.raw_length = param4;
}
function _M0TPB5ArrayGRP27ZSY22215gdsii13RecordSummaryE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPB6ResultGRP27ZSY22215gdsii13RecordPayloadRP27ZSY22215gdsii8GdsErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP27ZSY22215gdsii13RecordPayloadRP27ZSY22215gdsii8GdsErrorE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRP27ZSY22215gdsii13RecordPayloadRP27ZSY22215gdsii8GdsErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP27ZSY22215gdsii13RecordPayloadRP27ZSY22215gdsii8GdsErrorE2Ok.prototype.$tag = 1;
function _M0TP27ZSY22215gdsii13RecordSummary(param0, param1, param2, param3, param4, param5, param6) {
  this.index = param0;
  this.byte_offset = param1;
  this.byte_len = param2;
  this.record_type = param3;
  this.data_type = param4;
  this.summary = param5;
  this.raw_hex = param6;
}
function _M0TP27ZSY22215gdsii12Real8Inspect(param0, param1, param2, param3, param4, param5) {
  this.hex = param0;
  this.sign = param1;
  this.exp_ibm = param2;
  this.exp_unbiased = param3;
  this.mantissa_hex = param4;
  this.value = param5;
}
function _M0DTPC16result6ResultGRP27ZSY22215gdsii12Real8InspectRP27ZSY22215gdsii8GdsErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP27ZSY22215gdsii12Real8InspectRP27ZSY22215gdsii8GdsErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP27ZSY22215gdsii12Real8InspectRP27ZSY22215gdsii8GdsErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP27ZSY22215gdsii12Real8InspectRP27ZSY22215gdsii8GdsErrorE2Ok.prototype.$tag = 1;
function _M0TPB9ArrayViewGUsiEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB9ArrayViewGUsRPB5ArrayGsEEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB9ArrayViewGUsbEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGUssEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB9ArrayViewGUUssEbEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGRPB5ArrayGsEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP27ZSY22215gdsii7CellDag(param0, param1, param2, param3, param4) {
  this.cells = param0;
  this.top_cells = param1;
  this.edges = param2;
  this.dangling_refs = param3;
  this.cycles = param4;
}
function _M0TPB5ArrayGRP27ZSY22215gdsii6PointFE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP27ZSY22215gdsii14FlattenOptions(param0, param1, param2, param3, param4) {
  this.max_depth = param0;
  this.layer_filter = param1;
  this.include_paths_as_polygons = param2;
  this.round_segments = param3;
  this.allow_dangling = param4;
}
function _M0TP27ZSY22215gdsii11FlatPolygon(param0, param1, param2, param3) {
  this.layer = param0;
  this.datatype = param1;
  this.points = param2;
  this.source_cell = param3;
}
function _M0TP27ZSY22215gdsii8FlatText(param0, param1, param2, param3, param4, param5) {
  this.layer = param0;
  this.texttype = param1;
  this.position = param2;
  this.text = param3;
  this.angle = param4;
  this.mag = param5;
}
function _M0TPB9ArrayViewGUsRP27ZSY22215gdsii7GdsCellEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0DTPC16result6ResultGRP27ZSY22215gdsii13FlattenedCellRP27ZSY22215gdsii8GdsErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP27ZSY22215gdsii13FlattenedCellRP27ZSY22215gdsii8GdsErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP27ZSY22215gdsii13FlattenedCellRP27ZSY22215gdsii8GdsErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP27ZSY22215gdsii13FlattenedCellRP27ZSY22215gdsii8GdsErrorE2Ok.prototype.$tag = 1;
function _M0TPB5ArrayGRP27ZSY22215gdsii11FlatPolygonE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP27ZSY22215gdsii8FlatTextE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB8MutLocalGORP27ZSY22215gdsii4BBoxE(param0) {
  this.val = param0;
}
function _M0TP27ZSY22215gdsii13FlattenedCell(param0, param1, param2, param3) {
  this.name = param0;
  this.polygons = param1;
  this.texts = param2;
  this.bbox = param3;
}
function _M0TPB9ArrayViewGUUiiEiEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB9ArrayViewGUUiiEdEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB9ArrayViewGUUiiERP27ZSY22215gdsii4BBoxEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGUiiEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
function _M0TP27ZSY22215gdsii16LayerDensityStat(param0, param1, param2, param3, param4, param5, param6) {
  this.layer = param0;
  this.datatype = param1;
  this.polygon_count = param2;
  this.area_dbu2 = param3;
  this.area_um2 = param4;
  this.density_ratio = param5;
  this.bbox = param6;
}
function _M0TPB5ArrayGRP27ZSY22215gdsii11TileDensityE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP27ZSY22215gdsii11TileDensity(param0, param1, param2, param3) {
  this.col = param0;
  this.row = param1;
  this.bbox = param2;
  this.density_ratio = param3;
}
function _M0DTPC16result6ResultGRP27ZSY22215gdsii13DensityReportRP27ZSY22215gdsii8GdsErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP27ZSY22215gdsii13DensityReportRP27ZSY22215gdsii8GdsErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP27ZSY22215gdsii13DensityReportRP27ZSY22215gdsii8GdsErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP27ZSY22215gdsii13DensityReportRP27ZSY22215gdsii8GdsErrorE2Ok.prototype.$tag = 1;
function _M0TP27ZSY22215gdsii13DensityReport(param0, param1, param2, param3, param4, param5, param6) {
  this.cell_name = param0;
  this.chip_bbox = param1;
  this.chip_area_um2 = param2;
  this.layers = param3;
  this.max_tile_density = param4;
  this.min_tile_density = param5;
  this.tiles = param6;
}
function _M0TPB9ArrayViewGUUiiEbEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP27ZSY22215gdsii7DrcRule(param0, param1, param2, param3, param4, param5, param6, param7) {
  this.rule_name = param0;
  this.kind = param1;
  this.layer = param2;
  this.datatype = param3;
  this.enclosing_layer = param4;
  this.enclosing_datatype = param5;
  this.threshold_dbu = param6;
  this.message = param7;
}
function _M0TPB5ArrayGRP27ZSY22215gdsii7DrcRuleE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function $compare_float(a, b) {
  return (a >= b) - (a <= b);
}
function _M0TPB9ArrayViewGUibEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0DTPC16option6OptionGORPB5ArrayGUiiEEE4None() {}
_M0DTPC16option6OptionGORPB5ArrayGUiiEEE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGORPB5ArrayGUiiEEE4None__ = new _M0DTPC16option6OptionGORPB5ArrayGUiiEEE4None();
function _M0DTPC16option6OptionGORPB5ArrayGUiiEEE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGORPB5ArrayGUiiEEE4Some.prototype.$tag = 1;
function _M0TPB9ArrayViewGUUiiERPB5ArrayGUiRP27ZSY22215gdsii4BBoxEEEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGUiRP27ZSY22215gdsii4BBoxEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP27ZSY22215gdsii12DrcViolationE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP27ZSY22215gdsii12DrcViolation(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
  this.rule_name = param0;
  this.kind = param1;
  this.layer = param2;
  this.datatype = param3;
  this.measured_dbu = param4;
  this.threshold_dbu = param5;
  this.bbox = param6;
  this.poly_indices = param7;
  this.message = param8;
}
function _M0TPB9ArrayViewGUUiiERPB5ArrayGiEEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0DTPC16result6ResultGRP27ZSY22215gdsii9DrcReportRP27ZSY22215gdsii8GdsErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP27ZSY22215gdsii9DrcReportRP27ZSY22215gdsii8GdsErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP27ZSY22215gdsii9DrcReportRP27ZSY22215gdsii8GdsErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP27ZSY22215gdsii9DrcReportRP27ZSY22215gdsii8GdsErrorE2Ok.prototype.$tag = 1;
function _M0TP27ZSY22215gdsii9DrcReport(param0, param1, param2, param3) {
  this.cell_name = param0;
  this.rules_checked = param1;
  this.violation_count = param2;
  this.violations = param3;
}
function _M0TP27ZSY22215gdsii11PendingElem(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19) {
  this.kind = param0;
  this.layer = param1;
  this.sub_type = param2;
  this.path_type = param3;
  this.width = param4;
  this.bgn_extn = param5;
  this.end_extn = param6;
  this.presentation = param7;
  this.strans = param8;
  this.mag = param9;
  this.angle = param10;
  this.sname = param11;
  this.cols = param12;
  this.rows = param13;
  this.points = param14;
  this.text = param15;
  this.elflags = param16;
  this.plex = param17;
  this.pending_propattr = param18;
  this.properties = param19;
}
function _M0DTPC16result6ResultGURP27ZSY22215gdsii9TimestampRP27ZSY22215gdsii9TimestampERP27ZSY22215gdsii8GdsErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGURP27ZSY22215gdsii9TimestampRP27ZSY22215gdsii9TimestampERP27ZSY22215gdsii8GdsErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGURP27ZSY22215gdsii9TimestampRP27ZSY22215gdsii9TimestampERP27ZSY22215gdsii8GdsErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGURP27ZSY22215gdsii9TimestampRP27ZSY22215gdsii9TimestampERP27ZSY22215gdsii8GdsErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGiRP27ZSY22215gdsii8GdsErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRP27ZSY22215gdsii8GdsErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGiRP27ZSY22215gdsii8GdsErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRP27ZSY22215gdsii8GdsErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGsRP27ZSY22215gdsii8GdsErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGsRP27ZSY22215gdsii8GdsErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGsRP27ZSY22215gdsii8GdsErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGsRP27ZSY22215gdsii8GdsErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP27ZSY22215gdsii10GdsElementRP27ZSY22215gdsii8GdsErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP27ZSY22215gdsii10GdsElementRP27ZSY22215gdsii8GdsErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP27ZSY22215gdsii10GdsElementRP27ZSY22215gdsii8GdsErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP27ZSY22215gdsii10GdsElementRP27ZSY22215gdsii8GdsErrorE2Ok.prototype.$tag = 1;
function _M0TP27ZSY22215gdsii14DecoderMachine(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17) {
  this.state = param0;
  this.version = param1;
  this.mod_time = param2;
  this.access_time = param3;
  this.libname = param4;
  this.user_unit_per_dbu = param5;
  this.meters_per_dbu = param6;
  this.reflibs = param7;
  this.fonts = param8;
  this.attrtable = param9;
  this.generations = param10;
  this.cells = param11;
  this.cur_cell_name = param12;
  this.cur_cell_ctime = param13;
  this.cur_cell_mtime = param14;
  this.cur_cell_elements = param15;
  this.cur_elem = param16;
  this.seen_endlib = param17;
}
function _M0DTPC16result6ResultGRP27ZSY22215gdsii10GdsLibraryRP27ZSY22215gdsii8GdsErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP27ZSY22215gdsii10GdsLibraryRP27ZSY22215gdsii8GdsErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP27ZSY22215gdsii10GdsLibraryRP27ZSY22215gdsii8GdsErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP27ZSY22215gdsii10GdsLibraryRP27ZSY22215gdsii8GdsErrorE2Ok.prototype.$tag = 1;
function _M0TPB5ArrayGzE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP27ZSY22215gdsii10AuditIssue(param0, param1, param2, param3, param4, param5) {
  this.severity = param0;
  this.code = param1;
  this.record_index = param2;
  this.byte_offset = param3;
  this.cell_name = param4;
  this.message = param5;
}
function _M0TP27ZSY22215gdsii11AuditReport(param0, param1, param2, param3, param4) {
  this.issues = param0;
  this.error_count = param1;
  this.warning_count = param2;
  this.record_count = param3;
  this.cell_count = param4;
}
function _M0TPB5ArrayGRP27ZSY22215gdsii10AuditIssueE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPB6ResultGURP27ZSY22215gdsii9TimestampRP27ZSY22215gdsii9TimestampERP27ZSY22215gdsii8GdsErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGURP27ZSY22215gdsii9TimestampRP27ZSY22215gdsii9TimestampERP27ZSY22215gdsii8GdsErrorE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGURP27ZSY22215gdsii9TimestampRP27ZSY22215gdsii9TimestampERP27ZSY22215gdsii8GdsErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGURP27ZSY22215gdsii9TimestampRP27ZSY22215gdsii9TimestampERP27ZSY22215gdsii8GdsErrorE2Ok.prototype.$tag = 1;
function _M0DTPB6ResultGRP27ZSY22215gdsii10GdsElementRP27ZSY22215gdsii8GdsErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP27ZSY22215gdsii10GdsElementRP27ZSY22215gdsii8GdsErrorE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRP27ZSY22215gdsii10GdsElementRP27ZSY22215gdsii8GdsErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP27ZSY22215gdsii10GdsElementRP27ZSY22215gdsii8GdsErrorE2Ok.prototype.$tag = 1;
function _M0DTPB6ResultGuRP27ZSY22215gdsii8GdsErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGuRP27ZSY22215gdsii8GdsErrorE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok.prototype.$tag = 1;
var _M0FPC28encoding4utf816encode__utf8__js = (() => {
   const encoder = new TextEncoder();
   return function(src, start, len, bom) {
     const end = start + len;
     const encoded = encoder.encode(src.slice(start, end));
     if (!bom) {
       return encoded;
     }
     const result = new Uint8Array(encoded.length + 3);
     result[0] = 0xEF;
     result[1] = 0xBB;
     result[2] = 0xBF;
     result.set(encoded, 3);
     return result;
   };
 })();
var _M0FPC28encoding4utf823decode__utf8__lossy__js = ((preserveBOMDecoder, dropBOMDecoder) => function(bytes, start, len, preserveBOM) {
   const end = start + len;
   const slice = bytes.subarray(start, end);
   const decoder = preserveBOM ? preserveBOMDecoder : dropBOMDecoder;
   return decoder.decode(slice);
 })(
   new TextDecoder("utf-8", { ignoreBOM: true }),
   new TextDecoder("utf-8", { ignoreBOM: false }),
 );
function _M0DTPB6ResultGRP27ZSY22215gdsii12Real8InspectRP27ZSY22215gdsii8GdsErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP27ZSY22215gdsii12Real8InspectRP27ZSY22215gdsii8GdsErrorE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRP27ZSY22215gdsii12Real8InspectRP27ZSY22215gdsii8GdsErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP27ZSY22215gdsii12Real8InspectRP27ZSY22215gdsii8GdsErrorE2Ok.prototype.$tag = 1;
function _M0DTPB6ResultGRP27ZSY22215gdsii10GdsLibraryRP27ZSY22215gdsii8GdsErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP27ZSY22215gdsii10GdsLibraryRP27ZSY22215gdsii8GdsErrorE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRP27ZSY22215gdsii10GdsLibraryRP27ZSY22215gdsii8GdsErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP27ZSY22215gdsii10GdsLibraryRP27ZSY22215gdsii8GdsErrorE2Ok.prototype.$tag = 1;
function _M0DTPB6ResultGRPC14json4JsonRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRPC14json4JsonRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRPC14json4JsonRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRPC14json4JsonRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0TPB9ArrayViewGUUiiERPB5ArrayGRP27ZSY22215gdsii11FlatPolygonEEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0DTPB6ResultGRP27ZSY22215gdsii13FlattenedCellRP27ZSY22215gdsii8GdsErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP27ZSY22215gdsii13FlattenedCellRP27ZSY22215gdsii8GdsErrorE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRP27ZSY22215gdsii13FlattenedCellRP27ZSY22215gdsii8GdsErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP27ZSY22215gdsii13FlattenedCellRP27ZSY22215gdsii8GdsErrorE2Ok.prototype.$tag = 1;
function _M0DTPB6ResultGzRP27ZSY22215gdsii8GdsErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGzRP27ZSY22215gdsii8GdsErrorE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGzRP27ZSY22215gdsii8GdsErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGzRP27ZSY22215gdsii8GdsErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16option6OptionGORP27ZSY22215gdsii4BBoxE4None() {}
_M0DTPC16option6OptionGORP27ZSY22215gdsii4BBoxE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGORP27ZSY22215gdsii4BBoxE4None__ = new _M0DTPC16option6OptionGORP27ZSY22215gdsii4BBoxE4None();
function _M0DTPC16option6OptionGORP27ZSY22215gdsii4BBoxE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGORP27ZSY22215gdsii4BBoxE4Some.prototype.$tag = 1;
function _M0DTPB6ResultGRP27ZSY22215gdsii13DensityReportRP27ZSY22215gdsii8GdsErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP27ZSY22215gdsii13DensityReportRP27ZSY22215gdsii8GdsErrorE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRP27ZSY22215gdsii13DensityReportRP27ZSY22215gdsii8GdsErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP27ZSY22215gdsii13DensityReportRP27ZSY22215gdsii8GdsErrorE2Ok.prototype.$tag = 1;
function _M0DTPB6ResultGRP27ZSY22215gdsii9DrcReportRP27ZSY22215gdsii8GdsErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP27ZSY22215gdsii9DrcReportRP27ZSY22215gdsii8GdsErrorE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRP27ZSY22215gdsii9DrcReportRP27ZSY22215gdsii8GdsErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP27ZSY22215gdsii9DrcReportRP27ZSY22215gdsii8GdsErrorE2Ok.prototype.$tag = 1;
var _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow = { method_0: _M0IP016_24default__implPB4Show6outputGsE, method_1: _M0IPC16string6StringPB4Show10to__string };
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
var _M0FPB18double__max__value = $i64_reinterpret_f64(9218868437227405311n);
var _M0FPB18double__min__value = $i64_reinterpret_f64(18442240474082181119n);
var _M0MPB4Iter4nextN6constrS866GUsRPC14json4JsonEE = 0;
var _M0MPB4Iter4nextN6constrS867GUsRPC14json4JsonEE = 0;
var _M0MPB4Iter4IterN6constrS894GUsRPC14json4JsonEE = 0;
var _M0FPC15float25f2s__pow5__inv__split__hi = [2305843009213693952n, 1844674407370955161n, 1475739525896764129n, 1180591620717411303n, 1888946593147858085n, 1511157274518286468n, 1208925819614629174n, 1934281311383406679n, 1547425049106725343n, 1237940039285380274n, 1980704062856608439n, 1584563250285286751n, 1267650600228229401n, 2028240960365167042n, 1622592768292133633n, 1298074214633706907n, 2076918743413931051n, 1661534994731144841n, 1329227995784915872n, 2126764793255865396n, 1701411834604692317n, 1361129467683753853n, 2177807148294006166n, 1742245718635204932n, 1393796574908163946n, 2230074519853062314n, 1784059615882449851n, 1427247692705959881n, 2283596308329535809n, 1826877046663628647n, 1461501637330902918n];
var _M0FPC15float20f2s__pow5__split__hi = [1152921504606846976n, 1441151880758558720n, 1801439850948198400n, 2251799813685248000n, 1407374883553280000n, 1759218604441600000n, 2199023255552000000n, 1374389534720000000n, 1717986918400000000n, 2147483648000000000n, 1342177280000000000n, 1677721600000000000n, 2097152000000000000n, 1310720000000000000n, 1638400000000000000n, 2048000000000000000n, 1280000000000000000n, 1600000000000000000n, 2000000000000000000n, 1250000000000000000n, 1562500000000000000n, 1953125000000000000n, 1220703125000000000n, 1525878906250000000n, 1907348632812500000n, 1192092895507812500n, 1490116119384765625n, 1862645149230957031n, 1164153218269348144n, 1455191522836685180n, 1818989403545856475n, 2273736754432320594n, 1421085471520200371n, 1776356839400250464n, 2220446049250313080n, 1387778780781445675n, 1734723475976807094n, 2168404344971008868n, 1355252715606880542n, 1694065894508600678n, 2117582368135750847n, 1323488980084844279n, 1654361225106055349n, 2067951531382569187n, 1292469707114105741n, 1615587133892632177n, 2019483917365790221n, 1262177448353618888n];
var _M0FPC16double14not__a__number = $i64_reinterpret_f64(9221120237041090561n);
var _M0FPC16double8infinity = $i64_reinterpret_f64(9218868437227405312n);
var _M0FPC16double13neg__infinity = $i64_reinterpret_f64(18442240474082181120n);
var _M0FPC28internal7strconv15range__err__str = "value out of range";
var _M0FPC28internal7strconv16syntax__err__str = "invalid syntax";
var _M0FPC28internal7strconv17min__19digit__int = 1000000000000000000n;
var _M0FPC28internal7strconv27eisel__lemire__pow10__table = [18054884314459144840n, 1671618768450675795n, 11284302696536965525n, 1044761730281672372n, 14105378370671206906n, 5917638181279478369n, 17631722963339008632n, 16620419763454123769n, 11019826852086880395n, 10387762352158827356n, 13774783565108600494n, 8373016921771146291n, 17218479456385750618n, 1242899115359157055n, 10761549660241094136n, 5388497965526861063n, 13451937075301367670n, 6735622456908576329n, 16814921344126709587n, 17642900107990496220n, 10509325840079193492n, 8720969558280366185n, 13136657300098991865n, 10901211947850457732n, 16420821625123739831n, 18238200953240460069n, 10263013515702337394n, 18316404623416369399n, 12828766894627921743n, 13672133742415685941n, 16035958618284902179n, 12478481159592219522n, 10022474136428063862n, 5493207715531443249n, 12528092670535079827n, 16089881681269079869n, 15660115838168849784n, 15500666083158961933n, 9787572398855531115n, 9687916301974351208n, 12234465498569413894n, 7498209359040551106n, 15293081873211767368n, 149389661945913074n, 9558176170757354605n, 93368538716195671n, 11947720213446693256n, 4728396691822632493n, 14934650266808366570n, 5910495864778290617n, 9334156416755229106n, 8305745933913819539n, 11667695520944036383n, 1158810380537498616n, 14584619401180045478n, 15283571030954036982n, 18230774251475056848n, 9881091751837770420n, 11394233907171910530n, 6175682344898606512n, 14242792383964888162n, 16942974967978033949n, 17803490479956110203n, 11955346673117766628n, 11127181549972568877n, 5166248661484910190n, 13908976937465711096n, 11069496845283525642n, 17386221171832138870n, 13836871056604407053n, 10866388232395086794n, 4036358391950366504n, 13582985290493858492n, 14268820026792733938n, 16978731613117323115n, 17836025033490917422n, 10611707258198326947n, 8841672636718129437n, 13264634072747908684n, 6440404777470273892n, 16580792590934885855n, 8050505971837842365n, 10362995369334303659n, 11949095260039733334n, 12953744211667879574n, 10324683056622278764n, 16192180264584849468n, 3682481783923072647n, 10120112665365530917n, 11524923151806696212n, 12650140831706913647n, 571095884476206553n, 15812676039633642058n, 14548927910877421904n, 9882922524771026286n, 13704765962725776594n, 12353653155963782858n, 7907585416552444934n, 15442066444954728573n, 661109733835780360n, 9651291528096705358n, 2719036592861056677n, 12064114410120881697n, 12622167777931096654n, 15080143012651102122n, 1942651667131707105n, 9425089382906938826n, 5825843310384704845n, 11781361728633673532n, 16505676174835656864n, 14726702160792091916n, 2185351144835019464n, 18408377700990114895n, 2731688931043774330n, 11505236063118821809n, 8624834609543440812n, 14381545078898527261n, 15392729280356688919n, 17976931348623159077n, 5405853545163697437n, 11235582092889474423n, 5684501474941004850n, 14044477616111843029n, 2493940825248868159n, 17555597020139803786n, 7729112049988473103n, 10972248137587377366n, 9442381049670183593n, 13715310171984221708n, 2579604275232953683n, 17144137714980277135n, 3224505344041192104n, 10715086071862673209n, 8932844867666826921n, 13393857589828341511n, 15777742103010921555n, 16742321987285426889n, 15110491610336264040n, 10463951242053391806n, 2526528228819083169n, 13079939052566739757n, 12381532322878629770n, 16349923815708424697n, 1641857348316123500n, 10218702384817765435n, 12555375888766046947n, 12773377981022206794n, 11082533842530170780n, 15966722476277758493n, 4629795266307937667n, 9979201547673599058n, 5199465050656154994n, 12474001934591998822n, 15722703350174969551n, 15592502418239998528n, 10430007150863936130n, 9745314011399999080n, 6518754469289960081n, 12181642514249998850n, 8148443086612450102n, 15227053142812498563n, 962181821410786819n, 9516908214257811601n, 16742264702877599426n, 11896135267822264502n, 7092772823314835570n, 14870169084777830627n, 18089338065998320271n, 9293855677986144142n, 8999993282035256217n, 11617319597482680178n, 2026619565689294464n, 14521649496853350222n, 11756646493966393888n, 18152061871066687778n, 5472436080603216552n, 11345038669416679861n, 8031958568804398249n, 14181298336770849826n, 14651634229432885715n, 17726622920963562283n, 9091170749936331336n, 11079139325602226427n, 3376138709496513133n, 13848924157002783033n, 18055231442152805128n, 17311155196253478792n, 8733981247408842698n, 10819471997658424245n, 5458738279630526686n, 13524339997073030306n, 11435108867965546262n, 16905424996341287883n, 5070514048102157020n, 10565890622713304927n, 863228270850154185n, 13207363278391631158n, 14914093393844856443n, 16509204097989538948n, 9419244705451294746n, 10318252561243461842n, 15110399977761835024n, 12897815701554327303n, 9664627935347517973n, 16122269626942909129n, 7469098900757009562n, 10076418516839318205n, 16197401859041600736n, 12595523146049147757n, 6411694268519837208n, 15744403932561434696n, 12626303854077184414n, 9840252457850896685n, 7891439908798240259n, 12300315572313620856n, 14475985904425188227n, 15375394465392026070n, 18094982380531485284n, 9609621540870016294n, 6697677969404790399n, 12012026926087520367n, 17595469498610763806n, 15015033657609400459n, 17382650854836066854n, 9384396036005875287n, 8558313775058847832n, 11730495045007344109n, 6086206200396171886n, 14663118806259180136n, 12219443768922602761n, 18328898507823975170n, 15274304711153253452n, 11455561567389984481n, 14158126462898171311n, 14319451959237480602n, 3862600023340550427n, 17899314949046850752n, 14051622066030463842n, 11187071843154281720n, 8782263791269039901n, 13983839803942852150n, 10977829739086299876n, 17479799754928565188n, 4498915137003099037n, 10924874846830353242n, 12035193997481712706n, 13656093558537941553n, 5820620459997365075n, 17070116948172426941n, 11887461593424094248n, 10668823092607766838n, 9735506505103752857n, 13336028865759708548n, 2946011094524915263n, 16670036082199635685n, 3682513868156144079n, 10418772551374772303n, 4607414176811284001n, 13023465689218465379n, 1147581702586717097n, 16279332111523081723n, 15269535183515560084n, 10174582569701926077n, 7237616480483531100n, 12718228212127407596n, 13658706619031801779n, 15897785265159259495n, 17073383273789752224n, 9936115790724537184n, 17588393573759676996n, 12420144738405671481n, 3538747893490044629n, 15525180923007089351n, 9035120885289943691n, 9703238076879430844n, 12564479580947296663n, 12129047596099288555n, 15705599476184120828n, 15161309495124110694n, 15020313326802763131n, 9475818434452569184n, 4776009810824339053n, 11844773043065711480n, 5970012263530423816n, 14805966303832139350n, 7462515329413029771n, 9253728939895087094n, 52386062455755702n, 11567161174868858867n, 9288854614924470436n, 14458951468586073584n, 6999382250228200141n, 18073689335732591980n, 8749227812785250177n, 11296055834832869987n, 14691639419845557168n, 14120069793541087484n, 13752863256379558556n, 17650087241926359355n, 17191079070474448196n, 11031304526203974597n, 8438581409832836170n, 13789130657754968246n, 15159912780718433117n, 17236413322193710308n, 9726518939043265588n, 10772758326371068942n, 15302446373756816800n, 13465947907963836178n, 9904685930341245193n, 16832434884954795223n, 3157485376071780683n, 10520271803096747014n, 8890957387685944783n, 13150339753870933768n, 1890324697752655170n, 16437924692338667210n, 2362905872190818963n, 10273702932711667006n, 6088502188546649756n, 12842128665889583757n, 16833999772538088003n, 16052660832361979697n, 7207441660390446292n, 10032913020226237310n, 16033866083812498692n, 12541141275282796638n, 10818960567910847557n, 15676426594103495798n, 4300328673033783639n, 9797766621314684873n, 16522763475928278486n, 12247208276643356092n, 6818396289628184396n, 15309010345804195115n, 8522995362035230495n, 9568131466127621947n, 3021029092058325107n, 11960164332659527433n, 17611344420355070096n, 14950205415824409292n, 8179122470161673908n, 9343878384890255807n, 14335323580705822000n, 11679847981112819759n, 13307468457454889596n, 14599809976391024699n, 12022649553391224092n, 18249762470488780874n, 10416625923311642211n, 11406101544055488046n, 11122077220497164286n, 14257626930069360058n, 4679224488766679549n, 17822033662586700072n, 15072402647813125244n, 11138771039116687545n, 9420251654883203278n, 13923463798895859431n, 16387000587031392001n, 17404329748619824289n, 15872064715361852097n, 10877706092887390181n, 3002511419460075705n, 13597132616109237726n, 8364825292752482535n, 16996415770136547158n, 1232659579085827361n, 10622759856335341973n, 14605470292210805812n, 13278449820419177467n, 4421779809981343554n, 16598062275523971834n, 915538744049291538n, 10373788922202482396n, 5183897733458195115n, 12967236152753102995n, 6479872166822743894n, 16209045190941378744n, 3488154190101041964n, 10130653244338361715n, 2180096368813151227n, 12663316555422952143n, 16560178516298602746n, 15829145694278690179n, 16088537126945865529n, 9893216058924181362n, 7749492695127472003n, 12366520073655226703n, 463493832054564196n, 15458150092069033378n, 14414425345350368957n, 9661343807543145861n, 13620701859271368502n, 12076679759428932327n, 3190819268807046916n, 15095849699286165408n, 17823582141290972357n, 9434906062053853380n, 11139738838306857723n, 11793632577567316725n, 13924673547883572154n, 14742040721959145907n, 3570783879572301480n, 18427550902448932383n, 18298537904747540562n, 11517219314030582739n, 18354115218108294707n, 14396524142538228424n, 18330958004207980480n, 17995655178172785531n, 4466953431550423984n, 11247284486357990957n, 486002885505321038n, 14059105607947488696n, 5219189625309039202n, 17573882009934360870n, 6523987031636299002n, 10983676256208975543n, 17912549950054850588n, 13729595320261219429n, 17779001419141175331n, 17161994150326524287n, 8388693718644305452n, 10726246343954077679n, 12160462601793772764n, 13407807929942597099n, 10588892233814828051n, 16759759912428246374n, 8624429273841147159n, 10474849945267653984n, 778582277723329070n, 13093562431584567480n, 973227847154161338n, 16366953039480709350n, 1216534808942701673n, 10229345649675443343n, 14595392310871352257n, 12786682062094304179n, 13632554370161802418n, 15983352577617880224n, 12429006944274865118n, 9989595361011175140n, 7768129340171790699n, 12486994201263968925n, 9710161675214738374n, 15608742751579961156n, 16749388112445810871n, 9755464219737475723n, 1244995533423855986n, 12194330274671844653n, 15391302472061983695n, 15242912843339805817n, 5404070034795315907n, 9526820527087378635n, 14906758817815542202n, 11908525658859223294n, 14021762503842039848n, 14885657073574029118n, 8303831092947774002n, 9303535670983768199n, 578208414664970847n, 11629419588729710248n, 14557818573613377271n, 14536774485912137810n, 18197273217016721589n, 18170968107390172263n, 13523219484416126178n, 11356855067118857664n, 15369541205401160717n, 14196068833898572081n, 765182433041899281n, 17745086042373215101n, 5568164059729762005n, 11090678776483259438n, 5785945546544795205n, 13863348470604074297n, 16455803970035769814n, 17329185588255092872n, 6734696907262548556n, 10830740992659433045n, 4209185567039092847n, 13538426240824291306n, 9873167977226253963n, 16923032801030364133n, 3118087934678041646n, 10576895500643977583n, 4254647968387469981n, 13221119375804971979n, 706623942056949572n, 16526399219756214973n, 14718337982853350677n, 10328999512347634358n, 11504804248497038125n, 12911249390434542948n, 5157633273766521849n, 16139061738043178685n, 6447041592208152311n, 10086913586276986678n, 6335244004343789146n, 12608641982846233347n, 17142427042284512241n, 15760802478557791684n, 16816347784428252397n, 9850501549098619803n, 1286845328412881940n, 12313126936373274753n, 15443614715798266137n, 15391408670466593442n, 5469460339465668959n, 9619630419041620901n, 8030098730593431003n, 12024538023802026126n, 14649309431669176658n, 15030672529752532658n, 9088264752731695015n, 9394170331095332911n, 10291851488884697288n, 11742712913869166139n, 8253128342678483706n, 14678391142336457674n, 5704724409920716729n, 18347988927920572092n, 16354277549255671720n, 11467493079950357558n, 998051431430019017n, 14334366349937946947n, 10470936326142299579n, 17917957937422433684n, 8476984389250486570n, 11198723710889021052n, 14521487280136329914n, 13998404638611276315n, 18151859100170412392n, 17498005798264095394n, 18078137856785627587n, 10936253623915059621n, 15910522178918405146n, 13670317029893824527n, 6053094668365842720n, 17087896287367280659n, 2954682317029915496n, 10679935179604550411n, 17987577512639554849n, 13349918974505688014n, 17872785872372055657n, 16687398718132110018n, 13117610303610293764n, 10429624198832568761n, 12810192458183821506n, 13037030248540710952n, 2177682517447613171n, 16296287810675888690n, 2722103146809516464n, 10185179881672430431n, 6313000485183335694n, 12731474852090538039n, 3279564588051781713n, 15914343565113172548n, 17934513790346890853n, 9946464728195732843n, 1985699082112030975n, 12433080910244666053n, 16317181907922202431n, 15541351137805832567n, 6561419329620589327n, 9713344461128645354n, 11018416108653950185n, 12141680576410806693n, 4549648098962661924n, 15177100720513508366n, 10298746142130715309n, 9485687950320942729n, 1825030320404309164n, 11857109937901178411n, 6892973918932774359n, 14821387422376473014n, 4004531380238580045n, 9263367138985295633n, 16337890167931276240n, 11579208923731619542n, 6587304654631931588n, 14474011154664524427n, 17457502855144690293n, 18092513943330655534n, 17210192550503474962n, 11307821214581659709n, 6144684325637283947n, 14134776518227074636n, 12292541425473992838n, 17668470647783843295n, 15365676781842491048n, 11042794154864902059n, 16521077016292638761n, 13803492693581127574n, 16039660251938410547n, 17254365866976409468n, 10826203278068237376n, 10783978666860255917n, 15989749085647424168n, 13479973333575319897n, 6152128301777116498n, 16849966666969149871n, 12301846395648783526n, 10531229166855718669n, 14606183024921571560n, 13164036458569648337n, 4422670725869800738n, 16455045573212060421n, 10140024425764638826n, 10284403483257537763n, 8643358275316593218n, 12855504354071922204n, 6192511825718353619n, 16069380442589902755n, 7740639782147942024n, 10043362776618689222n, 2532056854628769813n, 12554203470773361527n, 12388443105140738074n, 15692754338466701909n, 10873867862998534689n, 9807971461541688693n, 9102010423587778132n, 12259964326927110866n, 15989199047912110569n, 15324955408658888583n, 10763126773035362404n, 9578097130411805364n, 13644483260788183358n, 11972621413014756705n, 17055604075985229198n, 14965776766268445882n, 7484447039699372786n, 9353610478917778676n, 9289465418239495895n, 11692013098647223345n, 11611831772799369869n, 14615016373309029182n, 679731660717048624n, 18268770466636286477n, 10073036612751086588n, 11417981541647679048n, 8601490892183123069n, 14272476927059598810n, 10751863615228903837n, 17840596158824498513n, 4216457482181353988n, 11150372599265311570n, 14164500972431816002n, 13937965749081639463n, 8482254178684994195n, 17422457186352049329n, 5991131704928854840n, 10889035741470030830n, 15273672361649004035n, 13611294676837538538n, 9868718415206479236n, 17014118346046923173n, 3112525982153323237n, 10633823966279326983n, 4251171748059520975n, 13292279957849158729n, 702278666647013314n, 16615349947311448411n, 5489534351736154547n, 10384593717069655257n, 1125115960621402640n, 12980742146337069071n, 6018080969204141204n, 16225927682921336339n, 2910915193077788601n, 10141204801825835211n, 17960223060169475539n, 12676506002282294014n, 17838592806784456520n, 15845632502852867518n, 13074868971625794843n, 9903520314283042199n, 3560107088838733872n, 12379400392853802748n, 18285191916330581053n, 15474250491067253436n, 4409745821703674700n, 9671406556917033397n, 11979463175419572495n, 12089258196146291747n, 1139270913992301907n, 15111572745182864683n, 15259146697772541096n, 9444732965739290427n, 7231123676894144233n, 11805916207174113034n, 4427218577690292387n, 14757395258967641292n, 14757395258967641292n, 9223372036854775808n, 0n, 11529215046068469760n, 0n, 14411518807585587200n, 0n, 18014398509481984000n, 0n, 11258999068426240000n, 0n, 14073748835532800000n, 0n, 17592186044416000000n, 0n, 10995116277760000000n, 0n, 13743895347200000000n, 0n, 17179869184000000000n, 0n, 10737418240000000000n, 0n, 13421772800000000000n, 0n, 16777216000000000000n, 0n, 10485760000000000000n, 0n, 13107200000000000000n, 0n, 16384000000000000000n, 0n, 10240000000000000000n, 0n, 12800000000000000000n, 0n, 16000000000000000000n, 0n, 10000000000000000000n, 0n, 12500000000000000000n, 0n, 15625000000000000000n, 0n, 9765625000000000000n, 0n, 12207031250000000000n, 0n, 15258789062500000000n, 0n, 9536743164062500000n, 0n, 11920928955078125000n, 0n, 14901161193847656250n, 0n, 9313225746154785156n, 4611686018427387904n, 11641532182693481445n, 5764607523034234880n, 14551915228366851806n, 11817445422220181504n, 18189894035458564758n, 5548434740920451072n, 11368683772161602973n, 17302829768357445632n, 14210854715202003717n, 7793479155164643328n, 17763568394002504646n, 14353534962383192064n, 11102230246251565404n, 4359273333062107136n, 13877787807814456755n, 5449091666327633920n, 17347234759768070944n, 2199678564482154496n, 10842021724855044340n, 1374799102801346560n, 13552527156068805425n, 1718498878501683200n, 16940658945086006781n, 6759809616554491904n, 10587911840678754238n, 6530724019560251392n, 13234889800848442797n, 17386777061305090048n, 16543612251060553497n, 7898413271349198848n, 10339757656912845935n, 16465723340661719040n, 12924697071141057419n, 15970468157399760896n, 16155871338926321774n, 15351399178322313216n, 10097419586828951109n, 4982938468024057856n, 12621774483536188886n, 10840359103457460224n, 15777218104420236108n, 4327076842467049472n, 9860761315262647567n, 11927795063396681728n, 12325951644078309459n, 10298057810818464256n, 15407439555097886824n, 8260886245095692416n, 9629649721936179265n, 5163053903184807760n, 12037062152420224081n, 11065503397408397604n, 15046327690525280101n, 18443565265187884909n, 9403954806578300063n, 13833071299956122020n, 11754943508222875079n, 12679653106517764621n, 14693679385278593849n, 11237880364719817872n, 18367099231598242312n, 212292400617608628n, 11479437019748901445n, 132682750386005392n, 14349296274686126806n, 4777539456409894645n, 17936620343357658507n, 15195296357367144114n, 11210387714598536567n, 7191217214140771119n, 14012984643248170709n, 4377335499248575995n, 17516230804060213386n, 10083355392488107898n, 10947644252537633366n, 10913783138732455340n, 13684555315672041708n, 4418856886560793367n, 17105694144590052135n, 5523571108200991709n, 10691058840368782584n, 10369760970266701674n, 13363823550460978230n, 12962201212833377092n, 16704779438076222788n, 6979379479186945558n, 10440487148797639242n, 13585484211346616781n, 13050608935997049053n, 7758483227328495169n, 16313261169996311316n, 14309790052588006865n, 10195788231247694572n, 18166990819722280098n, 12744735289059618216n, 4261994450943298507n, 15930919111324522770n, 5327493063679123134n, 9956824444577826731n, 7941369183226839863n, 12446030555722283414n, 5315025460606161924n, 15557538194652854267n, 15867153862612478214n, 9723461371658033917n, 7611128154919104931n, 12154326714572542396n, 14125596212076269068n, 15192908393215677995n, 17656995265095336336n, 9495567745759798747n, 8729779031470891258n, 11869459682199748434n, 6300537770911226168n, 14836824602749685542n, 17099044250493808518n, 9273015376718553464n, 6075216638131242420n, 11591269220898191830n, 7594020797664053025n, 14489086526122739788n, 269153960225290473n, 18111358157653424735n, 336442450281613091n, 11319598848533390459n, 7127805559067090038n, 14149498560666738074n, 4298070930406474644n, 17686873200833422592n, 14595960699862869113n, 11054295750520889120n, 9122475437414293195n, 13817869688151111400n, 11403094296767866494n, 17272337110188889250n, 14253867870959833118n, 10795210693868055781n, 13520353437777283602n, 13494013367335069727n, 3065383741939440791n, 16867516709168837158n, 17666787732706464701n, 10542197943230523224n, 6430056314514152534n, 13177747429038154030n, 8037570393142690668n, 16472184286297692538n, 823590954573587527n, 10295115178936057836n, 5126430365035880108n, 12868893973670072295n, 6408037956294850135n, 16086117467087590369n, 3398361426941174765n, 10053823416929743980n, 13653190937906703988n, 12567279271162179975n, 17066488672383379985n, 15709099088952724969n, 16721424822051837077n, 9818186930595453106n, 3533361486141316317n, 12272733663244316382n, 13640073894531421205n, 15340917079055395478n, 7826720331309500698n, 9588073174409622174n, 280014188641050032n, 11985091468012027717n, 9573389772656088348n, 14981364335015034646n, 16578423234247498339n, 9363352709384396654n, 5749828502977298558n, 11704190886730495817n, 16410657665576399005n, 14630238608413119772n, 6678264026688335045n, 18287798260516399715n, 8347830033360418806n, 11429873912822749822n, 2911550761636567802n, 14287342391028437277n, 12862810488900485560n, 17859177988785546597n, 2243455055843443238n, 11161986242990966623n, 3708002419115845976n, 13952482803738708279n, 23317005467419566n, 17440603504673385348n, 13864204312116438170n, 10900377190420865842n, 17888499731927549664n, 13625471488026082303n, 13137252628054661272n, 17031839360032602879n, 11809879766640938686n, 10644899600020376799n, 14298703881791668535n, 13306124500025470999n, 13261693833812197764n, 16632655625031838749n, 11965431273837859301n, 10395409765644899218n, 9784237555362356015n, 12994262207056124023n, 3006924907348169211n, 16242827758820155028n, 17593714189467375226n, 10151767349262596893n, 1772699331562333708n, 12689709186578246116n, 6827560182880305039n, 15862136483222807645n, 8534450228600381299n, 9913835302014254778n, 7639874402088932264n, 12392294127517818473n, 326470965756389522n, 15490367659397273091n, 5019774725622874806n, 9681479787123295682n, 831516194300602802n, 12101849733904119602n, 10262767279730529310n, 15127312167380149503n, 3605087062808385830n, 9454570104612593439n, 9170708441896323000n, 11818212630765741799n, 6851699533943015846n, 14772765788457177249n, 3952938399001381903n, 9232978617785735780n, 13999801545444333449n, 11541223272232169725n, 17499751931805416812n, 14426529090290212157n, 8039631859474607303n, 18033161362862765196n, 14661225842770647033n, 11270725851789228247n, 18386638188586430203n, 14088407314736535309n, 18371611717305649850n, 17610509143420669137n, 9129456591349898601n, 11006568214637918210n, 17235125415662156385n, 13758210268297397763n, 12320534732722919674n, 17197762835371747204n, 10788982397476261688n, 10748601772107342002n, 15966486035277439363n, 13435752215134177503n, 10734735507242023396n, 16794690268917721879n, 8806733365625141341n, 10496681418073576174n, 12421737381156795194n, 13120851772591970218n, 6303799689591218185n, 16401064715739962772n, 17103121648843798539n, 10250665447337476733n, 1466078993672598279n, 12813331809171845916n, 6444284760518135752n, 16016664761464807395n, 8055355950647669691n, 10010415475915504622n, 2728754459941099604n, 12513019344894380777n, 12634315111781150314n, 15641274181117975972n, 1957835834444274180n, 9775796363198734982n, 10447019433382447170n, 12219745453998418728n, 3835402254873283155n, 15274681817498023410n, 4794252818591603944n, 9546676135936264631n, 7608094030047140369n, 11933345169920330789n, 4898431519131537557n, 14916681462400413486n, 10734725417341809851n, 9322925914000258429n, 2097517367411243253n, 11653657392500323036n, 7233582727691441970n, 14567071740625403795n, 9041978409614302462n, 18208839675781754744n, 6690786993590490174n, 11380524797363596715n, 4181741870994056359n, 14225655996704495894n, 615491320315182544n, 17782069995880619867n, 9992736187248753989n, 11113793747425387417n, 3939617107816777291n, 13892242184281734271n, 9536207403198359517n, 17365302730352167839n, 7308573235570561493n, 10853314206470104899n, 11485387299872682789n, 13566642758087631124n, 9745048106413465582n, 16958303447609538905n, 12181310133016831978n, 10598939654755961816n, 695789805494438130n, 13248674568444952270n, 869737256868047663n, 16560843210556190337n, 10310543607939835386n, 10350527006597618960n, 17973304801030866876n, 12938158758247023701n, 4019886927579031980n, 16172698447808779626n, 9636544677901177879n, 10107936529880487266n, 10634526442115624078n, 12634920662350609083n, 4069786015789754290n, 15793650827938261354n, 475546501309804958n, 9871031767461413346n, 4908902581746016003n, 12338789709326766682n, 15359500264037295811n, 15423487136658458353n, 9976003293191843956n, 9639679460411536470n, 17764217104313372233n, 12049599325514420588n, 12981899343536939483n, 15061999156893025735n, 16227374179421174354n, 9413749473058141084n, 17059637889779315827n, 11767186841322676356n, 2877803288514593168n, 14708983551653345445n, 3597254110643241460n, 18386229439566681806n, 9108253656731439729n, 11491393399729176129n, 1080972517029761926n, 14364241749661470161n, 5962901664714590312n, 17955302187076837701n, 12065313099320625794n, 11222063866923023563n, 9846663696289085073n, 14027579833653779454n, 7696643601933968437n, 17534474792067224318n, 397432465562684739n, 10959046745042015198n, 14083453346258841674n, 13698808431302518998n, 8380944645968776284n, 17123510539128148748n, 1252808770606194547n, 10702194086955092967n, 10006377518483647400n, 13377742608693866209n, 7896285879677171346n, 16722178260867332761n, 14482043368023852087n, 10451361413042082976n, 2133748077373825698n, 13064201766302603720n, 2667185096717282123n, 16330252207878254650n, 3333981370896602653n, 10206407629923909156n, 6695424375237764562n, 12758009537404886445n, 8369280469047205703n, 15947511921756108056n, 15073286604736395033n, 9967194951097567535n, 9420804127960246895n, 12458993688871959419n, 7164319141522920715n, 15573742111089949274n, 4343712908476262990n, 9733588819431218296n, 7326506586225052273n, 12166986024289022870n, 9158133232781315341n, 15208732530361278588n, 2224294504121868368n, 9505457831475799117n, 10613556101930943538n, 11881822289344748896n, 17878631145841067327n, 14852277861680936121n, 3901544858591782542n, 9282673663550585075n, 13967680582688333849n, 11603342079438231344n, 12847914709933029407n, 14504177599297789180n, 16059893387416286759n, 18130221999122236476n, 1628122660560806833n, 11331388749451397797n, 10240948699705280078n, 14164235936814247246n, 17412871893058988002n, 17705294921017809058n, 12542717829468959195n, 11065809325636130661n, 12450884661845487401n, 13832261657045163327n, 1728547772024695539n, 17290327071306454158n, 15995742770313033136n, 10806454419566533849n, 5385653213018257806n, 13508068024458167311n, 11343752534700210161n, 16885085030572709139n, 9568004649947874797n, 10553178144107943212n, 3674159897003727796n, 13191472680134929015n, 4592699871254659745n, 16489340850168661269n, 1129188820640936778n, 10305838031355413293n, 3011586022114279438n, 12882297539194266616n, 8376168546070237202n, 16102871923992833270n, 10470210682587796502n, 10064294952495520794n, 1932195658189984910n, 12580368690619400992n, 11638616609592256945n, 15725460863274251240n, 14548270761990321182n, 9828413039546407025n, 9092669226243950738n, 12285516299433008781n, 15977522551232326327n, 15356895374291260977n, 6136845133758244197n, 9598059608932038110n, 15364743254667372383n, 11997574511165047638n, 9982557031479439671n, 14996968138956309548n, 3254824252494523781n, 9373105086847693467n, 11257637194663853171n, 11716381358559616834n, 9460360474902428559n, 14645476698199521043n, 2602078556773259891n, 18306845872749401303n, 17087656251248738576n, 11441778670468375814n, 17597314184671543466n, 14302223338085469768n, 12773270693984653525n, 17877779172606837210n, 15966588367480816906n, 11173611982879273256n, 14590803748102898470n, 13967014978599091570n, 18238504685128623088n, 17458768723248864463n, 13574758819556003052n, 10911730452030540289n, 15401753289863583763n, 13639663065038175362n, 5417133557047315992n, 17049578831297719202n, 15994788983163920798n, 10655986769561074501n, 14608429132904838403n, 13319983461951343127n, 4425478360848884291n, 16649979327439178909n, 920161932633717460n, 10406237079649486818n, 2880944217109767365n, 13007796349561858522n, 12824552308241985014n, 16259745436952323153n, 6807318348447705459n, 10162340898095201970n, 15783789013848285672n, 12702926122619002463n, 10506364230455581282n, 15878657653273753079n, 8521269269642088699n, 9924161033296095674n, 12243322321167387293n, 12405201291620119593n, 6080780864604458308n, 15506501614525149491n, 12212662099182960789n, 9691563509078218432n, 5327070802775656541n, 12114454386347773040n, 6658838503469570676n, 15143067982934716300n, 8323548129336963345n, 9464417489334197687n, 14425589617690377899n, 11830521861667747109n, 13420301003685584469n, 14788152327084683887n, 2940318199324816875n, 9242595204427927429n, 8755227902219092403n, 11553244005534909286n, 15555720896201253407n, 14441555006918636608n, 10221279083396790951n, 18051943758648295760n, 12776598854245988689n, 11282464849155184850n, 7985374283903742931n, 14103081061443981063n, 758345818024902856n, 17628851326804976328n, 14782990327813292282n, 11018032079253110205n, 9239368954883307676n, 13772540099066387756n, 16160897212031522499n, 17215675123832984696n, 1754377441329851508n, 10759796952395615435n, 1096485900831157192n, 13449746190494519293n, 15205665431321110202n, 16812182738118149117n, 5172023733869224041n, 10507614211323843198n, 5538357842881958977n, 13134517764154803997n, 16146319340457224530n, 16418147205193504997n, 6347841120289366950n, 10261342003245940623n, 6273243709394548296n, 12826677504057425779n, 3229868618315797466n, 16033346880071782223n, 17872393828176910545n, 10020841800044863889n, 18087775170251650946n, 12526052250056079862n, 8774660907532399971n, 15657565312570099828n, 1744954097560724156n, 9785978320356312392n, 10313968347830228405n, 12232472900445390490n, 12892460434787785506n, 15290591125556738113n, 6892203506629956075n, 9556619453472961320n, 15836842237712192307n, 11945774316841201651n, 1349308723430688768n, 14932217896051502063n, 15521693959570524672n, 9332636185032188789n, 16618587752372659776n, 11665795231290235987n, 6938176635183661008n, 14582244039112794984n, 4061034775552188356n, 18227805048890993730n, 5076293469440235445n, 11392378155556871081n, 7784369436827535057n, 14240472694446088851n, 14342147814461806725n, 17800590868057611064n, 13315998749649870503n, 11125369292536006915n, 8322499218531169064n, 13906711615670008644n, 5791438004736573426n, 17383389519587510805n, 7239297505920716783n, 10864618449742194253n, 6830403950414141941n, 13580773062177742816n, 13149690956445065330n, 16975966327722178520n, 16437113695556331663n, 10609978954826361575n, 10273196059722707289n, 13262473693532951969n, 8229809056225996208n, 16578092116916189961n, 14898947338709883164n, 10361307573072618726n, 2394313059052595121n, 12951634466340773407n, 12216263360670519709n, 16189543082925966759n, 10658643182410761733n, 10118464426828729224n, 13579181016647807939n, 12648080533535911530n, 16973976270809759924n, 15810100666919889413n, 11994098301657424097n, 9881312916824930883n, 9802154447749584012n, 12351641146031163604n, 7641007041259592112n, 15439551432538954505n, 9551258801574490140n, 9649719645336846565n, 17498751797052526097n, 12062149556671058207n, 8038381691033493909n, 15077686945838822759n, 5436291095364479483n];
var _M0FPC28internal7strconv12double__info = new _M0TPC28internal7strconv9FloatInfo(52, 11, -1023);
var _M0FPC28internal7strconv25min__exponent__fast__path = 18446744073709551594n;
var _M0FPC28internal7strconv25max__exponent__fast__path = 22n;
var _M0FPC28internal7strconv36max__exponent__disguised__fast__path = 37n;
var _M0FPC28internal7strconv25max__mantissa__fast__path = 9007199254740992n;
var _M0FPC28internal7strconv6powtab = [1, 3, 6, 9, 13, 16, 19, 23, 26, 29, 33, 36, 39, 43, 46, 49, 53, 56, 59];
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3425 = { _0: 0, _1: "" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3426 = { _0: 1, _1: "5" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3427 = { _0: 1, _1: "25" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3428 = { _0: 1, _1: "125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3429 = { _0: 2, _1: "625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3430 = { _0: 2, _1: "3125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3431 = { _0: 2, _1: "15625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3432 = { _0: 3, _1: "78125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3433 = { _0: 3, _1: "390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3434 = { _0: 3, _1: "1953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3435 = { _0: 4, _1: "9765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3436 = { _0: 4, _1: "48828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3437 = { _0: 4, _1: "244140625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3438 = { _0: 4, _1: "1220703125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3439 = { _0: 5, _1: "6103515625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3440 = { _0: 5, _1: "30517578125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3441 = { _0: 5, _1: "152587890625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3442 = { _0: 6, _1: "762939453125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3443 = { _0: 6, _1: "3814697265625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3444 = { _0: 6, _1: "19073486328125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3445 = { _0: 7, _1: "95367431640625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3446 = { _0: 7, _1: "476837158203125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3447 = { _0: 7, _1: "2384185791015625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3448 = { _0: 7, _1: "11920928955078125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3449 = { _0: 8, _1: "59604644775390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3450 = { _0: 8, _1: "298023223876953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3451 = { _0: 8, _1: "1490116119384765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3452 = { _0: 9, _1: "7450580596923828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3453 = { _0: 9, _1: "37252902984619140625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3454 = { _0: 9, _1: "186264514923095703125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3455 = { _0: 10, _1: "931322574615478515625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3456 = { _0: 10, _1: "4656612873077392578125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3457 = { _0: 10, _1: "23283064365386962890625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3458 = { _0: 10, _1: "116415321826934814453125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3459 = { _0: 11, _1: "582076609134674072265625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3460 = { _0: 11, _1: "2910383045673370361328125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3461 = { _0: 11, _1: "14551915228366851806640625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3462 = { _0: 12, _1: "72759576141834259033203125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3463 = { _0: 12, _1: "363797880709171295166015625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3464 = { _0: 12, _1: "1818989403545856475830078125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3465 = { _0: 13, _1: "9094947017729282379150390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3466 = { _0: 13, _1: "45474735088646411895751953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3467 = { _0: 13, _1: "227373675443232059478759765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3468 = { _0: 13, _1: "1136868377216160297393798828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3469 = { _0: 14, _1: "5684341886080801486968994140625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3470 = { _0: 14, _1: "28421709430404007434844970703125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3471 = { _0: 14, _1: "142108547152020037174224853515625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3472 = { _0: 15, _1: "710542735760100185871124267578125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3473 = { _0: 15, _1: "3552713678800500929355621337890625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3474 = { _0: 15, _1: "17763568394002504646778106689453125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3475 = { _0: 16, _1: "88817841970012523233890533447265625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3476 = { _0: 16, _1: "444089209850062616169452667236328125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3477 = { _0: 16, _1: "2220446049250313080847263336181640625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3478 = { _0: 16, _1: "11102230246251565404236316680908203125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3479 = { _0: 17, _1: "55511151231257827021181583404541015625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3480 = { _0: 17, _1: "277555756156289135105907917022705078125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3481 = { _0: 17, _1: "1387778780781445675529539585113525390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3482 = { _0: 18, _1: "6938893903907228377647697925567626953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3483 = { _0: 18, _1: "34694469519536141888238489627838134765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3484 = { _0: 18, _1: "173472347597680709441192448139190673828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3485 = { _0: 19, _1: "867361737988403547205962240695953369140625" };
var _M0FPC28internal7strconv19left__shift__cheats = [_M0FPC28internal7strconv19left__shift__cheatsN5tupleS3425, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3426, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3427, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3428, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3429, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3430, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3431, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3432, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3433, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3434, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3435, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3436, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3437, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3438, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3439, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3440, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3441, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3442, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3443, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3444, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3445, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3446, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3447, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3448, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3449, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3450, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3451, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3452, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3453, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3454, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3455, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3456, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3457, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3458, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3459, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3460, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3461, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3462, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3463, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3464, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3465, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3466, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3467, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3468, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3469, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3470, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3471, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3472, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3473, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3474, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3475, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3476, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3477, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3478, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3479, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3480, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3481, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3482, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3483, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3484, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3485];
var _M0FPC28internal7strconv10int__pow10 = [1n, 10n, 100n, 1000n, 10000n, 100000n, 1000000n, 10000000n, 100000000n, 1000000000n, 10000000000n, 100000000000n, 1000000000000n, 10000000000000n, 100000000000000n, 1000000000000000n];
var _M0FPC28internal7strconv5table = [1, 10, 100, 1000, 10000, 100000, 1000000, 10000000, 100000000, 1000000000, 10000000000, 100000000000, 1e+012, 1e+013, 1e+014, 1e+015, 1e+016, 1e+017, 1e+018, 1e+019, 1e+020, 1e+021, 1e+022, 0, 0, 0, 0, 0, 0, 0, 0, 0];
var _M0FPC28internal7strconv12checked__mulN6constrS3651 = 0n;
var _M0FPC14json4null = _M0DTPC14json4Json4Null__;
var _M0FPC14json17int__pow10__table = [1n, 10n, 100n, 1000n, 10000n, 100000n, 1000000n, 10000000n, 100000000n, 1000000000n, 10000000000n, 100000000000n, 1000000000000n, 10000000000000n, 100000000000000n, 1000000000000000n];
var _M0FPC14json12pow10__table = [1, 10, 100, 1000, 10000, 100000, 1000000, 10000000, 100000000, 1000000000, 10000000000, 100000000000, 1e+012, 1e+013, 1e+014, 1e+015, 1e+016, 1e+017, 1e+018, 1e+019, 1e+020, 1e+021, 1e+022, 0, 0, 0, 0, 0, 0, 0, 0, 0];
var _M0FPC14json12checked__mulN6constrS3929 = 0n;
var _M0MP27ZSY22215gdsii9Timestamp7defaultN6recordS4694 = new _M0TP27ZSY22215gdsii9Timestamp(126, 12, 8, 0, 0, 0);
var _M0MP27ZSY22215gdsii11Transform2D8identityN6recordS5412 = new _M0TP27ZSY22215gdsii11Transform2D(1, 0, 0, 0, 1, 0);
var _M0FP27zsy222113gdsii__bridge9in__bytes = new _M0TPB5ArrayGyE(new Uint8Array([]), 0);
var _M0FP27zsy222113gdsii__bridge10out__bytes = new _M0TPB5ArrayGyE(new Uint8Array([]), 0);
var _M0FPB4seed = _M0FPB12random__seed();
var _M0FPC15debug14print__contentN6recordS4524 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0MPC16string6String4trimN6recordS1493 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
var _M0FPC15debug15compact__middleN6recordS4406 = new _M0TPC16string10StringView("", 0, 0);
var _M0FPC15debug15compact__middleN6recordS4407 = new _M0TPC16string10StringView(" ", 0, 1);
var _M0FPC15debug15compact__middleN6recordS4408 = new _M0TPC16string10StringView(",", 0, 1);
var _M0FPC15debug14compact__linesN6recordS4417 = new _M0TPC16string10StringView(" ", 0, 1);
var _M0FPC15debug14compact__linesN6recordS4418 = new _M0TPC16string10StringView(" ", 0, 1);
var _M0FPC15debug14compact__linesN6recordS4419 = new _M0TPC16string10StringView("", 0, 0);
var _M0FPC15debug14compact__linesN6recordS4420 = new _M0TPC16string10StringView("(", 0, 1);
var _M0FPC15debug14compact__linesN6recordS4421 = new _M0TPC16string10StringView(" ", 0, 1);
var _M0IPC15float5FloatPB4Show10to__stringN6constrS3370 = 1;
var _M0FPC15debug19bracket__seq__linesN6recordS4469 = new _M0TPC16string10StringView("", 0, 0);
var _M0FP27ZSY22215gdsii19sample__cmos__nand2N6constrS4992 = 400;
var _M0FP27ZSY22215gdsii19sample__cmos__nand2N6constrS4993 = 2;
var _M0FP27ZSY22215gdsii19sample__cmos__nand2N6constrS4994 = 400;
var _M0FP27ZSY22215gdsii19sample__cmos__nand2N6constrS4995 = 2;
var _M0FP27ZSY22215gdsii19sample__cmos__nand2N6constrS4996 = 220;
var _M0FP27ZSY22215gdsii19sample__cmos__nand2N6constrS4997 = 1;
var _M0FP27ZSY22215gdsii14bytes__to__hexN10hex__charsS5332 = "0123456789ABCDEF";
var _M0FP27ZSY22215gdsii18summarize__payloadN10hex__charsS5340 = "0123456789ABCDEF";
var _M0FP27ZSY22215gdsii22sample__audit__defectsN6constrS5185 = -80;
var _M0FP27ZSY22215gdsii18check__drc_2einnerN6constrS6079 = true;
var _M0FP27ZSY22215gdsii17uint64__to__hex16N6digitsS5396 = "0123456789ABCDEF";
var _M0FPC28internal7strconv17parse__scientificN8exp__numS3523 = 0n;
var _M0FP27zsy222113gdsii__bridge22parse__framed__payloadN6constrS6920 = new _M0DTPB6ResultGURPB3MapGsRPC14json4JsonERP27ZSY22215gdsii10GdsLibraryEsE3Err("Export payload too short");
var _M0FP27zsy222113gdsii__bridge22parse__framed__payloadN6constrS6921 = new _M0DTPB6ResultGURPB3MapGsRPC14json4JsonERP27ZSY22215gdsii10GdsLibraryEsE3Err("Invalid export header length");
var _M0FP27zsy222113gdsii__bridge22parse__framed__payloadN6constrS6922 = new _M0DTPB6ResultGURPB3MapGsRPC14json4JsonERP27ZSY22215gdsii10GdsLibraryEsE3Err("Invalid export JSON options");
var _M0FP27ZSY22215gdsii24sample__ring__oscillatorN6constrS5190 = 360;
var _M0FP27ZSY22215gdsii24sample__ring__oscillatorN6constrS5191 = 0;
var _M0FP27ZSY22215gdsii24sample__ring__oscillatorN6constrS5192 = 360;
var _M0FP27ZSY22215gdsii24sample__ring__oscillatorN6constrS5193 = 0;
var _M0FP27ZSY22215gdsii24sample__ring__oscillatorN6constrS5194 = 180;
var _M0FP27ZSY22215gdsii24sample__ring__oscillatorN6constrS5195 = 0;
var _M0FP27ZSY22215gdsii24sample__ring__oscillatorN6constrS5196 = 360;
var _M0FP27ZSY22215gdsii24sample__ring__oscillatorN6constrS5197 = 2;
var _M0FP27ZSY22215gdsii24sample__ring__oscillatorN6constrS5198 = 360;
var _M0FP27ZSY22215gdsii24sample__ring__oscillatorN6constrS5199 = 2;
var _M0FP27ZSY22215gdsii24sample__ring__oscillatorN6constrS5200 = 180;
var _M0FP27ZSY22215gdsii24sample__ring__oscillatorN6constrS5201 = 0;
var _M0FP27ZSY22215gdsii24sample__ring__oscillatorN6constrS5202 = 180;
var _M0FP27ZSY22215gdsii24sample__ring__oscillatorN6constrS5203 = 2;
var _M0FP27ZSY22215gdsii17sample__sram__4x4N6constrS4999 = new _M0DTPC16option6OptionGdE4Some(180);
var _M0FP27ZSY22215gdsii17sample__sram__4x4N6constrS5000 = _M0FP27ZSY22215gdsii17sample__sram__4x4N6constrS4999;
var _M0FP27ZSY22215gdsii17sample__sram__4x4N6constrS5001 = 180;
var _M0FP27ZSY22215gdsii17sample__sram__4x4N6constrS5002 = 0;
var _M0FP27zsy222113gdsii__bridge8run__cmdN6constrS7071 = true;
var _M0FP27zsy222113gdsii__bridge8run__cmdN6constrS7072 = true;
function _M0MPC16string10StringView12unsafe__view(self, start, end) {
  return new _M0TPC16string10StringView(self.str, self.start + start | 0, self.start + end | 0);
}
function _M0FPB13consume4__acc(acc, input) {
  const _p = (acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0;
  return Math.imul(_p << 17 | (_p >>> 15 | 0), 668265263) | 0;
}
function _M0MPB6Hasher8consume4(self, input) {
  self.acc = _M0FPB13consume4__acc(self.acc, input);
}
function _M0MPB6Hasher13combine__uint(self, value) {
  self.acc = (self.acc >>> 0) + (4 >>> 0) | 0;
  _M0MPB6Hasher8consume4(self, value);
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRPC16string10StringViewEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGyE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGdEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGyEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGORP27ZSY22215gdsii4BBoxEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPB18UninitializedArray12unsafe__blitGyE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGyEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGRP27ZSY22215gdsii16LayerDensityStatE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRPC16string10StringViewEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGdE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGdEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGORP27ZSY22215gdsii4BBoxE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGORP27ZSY22215gdsii4BBoxEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGyE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Uint8Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGyE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGRP27ZSY22215gdsii16LayerDensityStatE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGRP27ZSY22215gdsii16LayerDensityStatE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGdE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGdE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGORP27ZSY22215gdsii4BBoxE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGORP27ZSY22215gdsii4BBoxE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(self, obj) {
  const _p = { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger };
  _p.method_table.method_2(_p.self, obj);
}
function _M0MPB13StringBuilder13write__objectGcE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGcE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGsE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGsE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGdE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGdE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGyE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGyE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGRP27ZSY22215gdsii16LayerDensityStatE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGRP27ZSY22215gdsii16LayerDensityStatE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGdE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGdE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGORP27ZSY22215gdsii4BBoxE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGORP27ZSY22215gdsii4BBoxE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
  return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
}
function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function _M0IPB13StringBuilderPB6Logger13write__string(self, str) {
  self.val = `${self.val}${str}`;
}
function _M0FPB32code__point__of__surrogate__pair(leading, trailing) {
  return (((Math.imul(leading - 55296 | 0, 1024) | 0) + trailing | 0) - 56320 | 0) + 65536 | 0;
}
function _M0MPC16string6String16unsafe__char__at(self, index) {
  const c1 = self.charCodeAt(index);
  if (c1 >= 55296 && c1 <= 56319) {
    const c2 = self.charCodeAt(index + 1 | 0);
    return _M0FPB32code__point__of__surrogate__pair(c1, c2);
  } else {
    return c1;
  }
}
function _M0MPC14byte4Byte7to__hexN14to__hex__digitS758(i) {
  if (i < 10) {
    const _p = (i + 48 | 0) & 255;
    return _p;
  } else {
    const _p = (i + 97 | 0) & 255;
    const _p$2 = (_p - 10 | 0) & 255;
    return _p$2;
  }
}
function _M0MPC14byte4Byte7to__hex(b) {
  const _self = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(_self, _M0MPC14byte4Byte7to__hexN14to__hex__digitS758((b / 16 | 0) & 255));
  _M0IPB13StringBuilderPB6Logger11write__char(_self, _M0MPC14byte4Byte7to__hexN14to__hex__digitS758((b % 16 | 0) & 255));
  const _p = _self;
  return _p.val;
}
function _M0MPC16string10StringView21clamped__view_2einner(self, start, end) {
  const len = self.end - self.start | 0;
  const str = self.str;
  const base = self.start;
  let lo;
  if (start <= 0) {
    lo = 0;
  } else {
    if (start >= len) {
      lo = len;
    } else {
      let _tmp;
      const _p = str.charCodeAt(base + start | 0);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = str.charCodeAt((base + start | 0) - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        lo = start + 1 | 0;
      } else {
        lo = start;
      }
    }
  }
  let hi;
  if (end === undefined) {
    hi = len;
  } else {
    const _Some = end;
    const _e = _Some;
    if (_e <= 0) {
      hi = 0;
    } else {
      if (_e >= len) {
        hi = len;
      } else {
        let _tmp;
        const _p = str.charCodeAt(base + _e | 0);
        if (_p >= 56320 && _p <= 57343) {
          const _p$2 = str.charCodeAt((base + _e | 0) - 1 | 0);
          _tmp = _p$2 >= 55296 && _p$2 <= 56319;
        } else {
          _tmp = false;
        }
        if (_tmp) {
          hi = _e - 1 | 0;
        } else {
          hi = _e;
        }
      }
    }
  }
  return lo >= hi ? new _M0TPC16string10StringView(str, base + lo | 0, base + lo | 0) : new _M0TPC16string10StringView(str, base + lo | 0, base + hi | 0);
}
function _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS772(_env, seg, i) {
  const self = _env._1;
  const logger = _env._0;
  if (i > seg) {
    logger.method_table.method_2(logger.self, _M0MPC16string10StringView21clamped__view_2einner(self, seg, i));
    return;
  } else {
    return;
  }
}
function _M0MPC16string10StringView18escape__to_2einner(self, logger, quote) {
  if (quote) {
    logger.method_table.method_3(logger.self, 34);
  }
  const len = self.end - self.start | 0;
  const _env = { _0: logger, _1: self };
  let _tmp = 0;
  let _tmp$2 = 0;
  _L: while (true) {
    const i = _tmp;
    const seg = _tmp$2;
    if (i >= len) {
      _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS772(_env, seg, i);
      break;
    }
    const code = self.str.charCodeAt(self.start + i | 0);
    let c;
    _L$2: {
      switch (code) {
        case 34: {
          c = code;
          break _L$2;
        }
        case 92: {
          c = code;
          break _L$2;
        }
        case 10: {
          _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS772(_env, seg, i);
          logger.method_table.method_0(logger.self, "\\n");
          _tmp = i + 1 | 0;
          _tmp$2 = i + 1 | 0;
          continue _L;
        }
        case 13: {
          _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS772(_env, seg, i);
          logger.method_table.method_0(logger.self, "\\r");
          _tmp = i + 1 | 0;
          _tmp$2 = i + 1 | 0;
          continue _L;
        }
        case 8: {
          _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS772(_env, seg, i);
          logger.method_table.method_0(logger.self, "\\b");
          _tmp = i + 1 | 0;
          _tmp$2 = i + 1 | 0;
          continue _L;
        }
        case 9: {
          _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS772(_env, seg, i);
          logger.method_table.method_0(logger.self, "\\t");
          _tmp = i + 1 | 0;
          _tmp$2 = i + 1 | 0;
          continue _L;
        }
        default: {
          if (code < 32) {
            _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS772(_env, seg, i);
            logger.method_table.method_0(logger.self, "\\u{");
            logger.method_table.method_4(logger.self, { self: _M0MPC14byte4Byte7to__hex(code & 255), method_table: _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
            logger.method_table.method_0(logger.self, "}");
            _tmp = i + 1 | 0;
            _tmp$2 = i + 1 | 0;
            continue _L;
          } else {
            _tmp = i + 1 | 0;
            continue _L;
          }
        }
      }
    }
    _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS772(_env, seg, i);
    logger.method_table.method_3(logger.self, 92);
    logger.method_table.method_3(logger.self, c);
    _tmp = i + 1 | 0;
    _tmp$2 = i + 1 | 0;
    continue;
  }
  if (quote) {
    logger.method_table.method_3(logger.self, 34);
    return;
  } else {
    return;
  }
}
function _M0MPC16string6String14escape_2einner(self, quote) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPC16string10StringView18escape__to_2einner(new _M0TPC16string10StringView(self, 0, self.length), { self: buf, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger }, quote);
  return buf.val;
}
function _M0MPB6Hasher12combine__int(self, value) {
  _M0MPB6Hasher13combine__uint(self, value);
}
function _M0MPB6Hasher7combineGUssEE(self, value) {
  _M0IPC15tuple6Tuple2PB4Hash13hash__combineGssE(value, self);
}
function _M0MPB6Hasher7combineGUiiEE(self, value) {
  _M0IPC15tuple6Tuple2PB4Hash13hash__combineGiiE(value, self);
}
function _M0MPB6Hasher7combineGsE(self, value) {
  _M0IPC16string6StringPB4Hash13hash__combine(value, self);
}
function _M0MPB6Hasher7combineGiE(self, value) {
  _M0IPC13int3IntPB4Hash13hash__combine(value, self);
}
function _M0IPC15tuple6Tuple2PB4Hash13hash__combineGssE(self, hasher) {
  const _a = self._0;
  const _b = self._1;
  _M0MPB6Hasher7combineGsE(hasher, _a);
  _M0MPB6Hasher7combineGsE(hasher, _b);
}
function _M0IPC15tuple6Tuple2PB4Hash13hash__combineGiiE(self, hasher) {
  const _a = self._0;
  const _b = self._1;
  _M0MPB6Hasher7combineGiE(hasher, _a);
  _M0MPB6Hasher7combineGiE(hasher, _b);
}
function _M0IP016_24default__implPB2Eq10not__equalGRPC16string10StringViewE(x, y) {
  return !_M0IPC16string10StringViewPB2Eq5equal(x, y);
}
function _M0IP016_24default__implPB2Eq10not__equalGRP27ZSY22215gdsii10RecordTypeE(x, y) {
  return !_M0IP27ZSY22215gdsii10RecordTypePB2Eq5equal(x, y);
}
function _M0IP016_24default__implPB2Eq10not__equalGRP27ZSY22215gdsii5PointE(x, y) {
  return !(x.x === y.x && x.y === y.y);
}
function _M0MPB6Hasher14Hasher_2einner(seed) {
  return new _M0TPB6Hasher((seed >>> 0) + (374761393 >>> 0) | 0);
}
function _M0MPB6Hasher6Hasher(seed$46$opt) {
  let seed;
  if (seed$46$opt === undefined) {
    seed = _M0FPB4seed;
  } else {
    const _Some = seed$46$opt;
    seed = _Some;
  }
  return _M0MPB6Hasher14Hasher_2einner(seed);
}
function _M0FPB14avalanche__acc(acc) {
  let acc$2 = acc;
  acc$2 = acc$2 ^ (acc$2 >>> 15 | 0);
  acc$2 = Math.imul(acc$2, -2048144777) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 13 | 0);
  acc$2 = Math.imul(acc$2, -1028477379) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 16 | 0);
  return acc$2;
}
function _M0FPB13finalize__acc(acc) {
  return _M0FPB14avalanche__acc(acc);
}
function _M0MPB6Hasher8finalize(self) {
  return _M0FPB13finalize__acc(self.acc);
}
function _M0IP016_24default__implPB4Hash4hashGUssEE(self) {
  const h = _M0MPB6Hasher6Hasher(undefined);
  _M0MPB6Hasher7combineGUssEE(h, self);
  return _M0MPB6Hasher8finalize(h);
}
function _M0IP016_24default__implPB4Hash4hashGUiiEE(self) {
  const h = _M0MPB6Hasher6Hasher(undefined);
  _M0MPB6Hasher7combineGUiiEE(h, self);
  return _M0MPB6Hasher8finalize(h);
}
function _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPC16string6String21clamped__view_2einner(self, start, end) {
  const len = self.length;
  let lo;
  if (start <= 0) {
    lo = 0;
  } else {
    if (start >= len) {
      lo = len;
    } else {
      let _tmp;
      const _p = self.charCodeAt(start);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(start - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        lo = start + 1 | 0;
      } else {
        lo = start;
      }
    }
  }
  let hi;
  if (end === undefined) {
    hi = len;
  } else {
    const _Some = end;
    const _e = _Some;
    if (_e <= 0) {
      hi = 0;
    } else {
      if (_e >= len) {
        hi = len;
      } else {
        let _tmp;
        const _p = self.charCodeAt(_e);
        if (_p >= 56320 && _p <= 57343) {
          const _p$2 = self.charCodeAt(_e - 1 | 0);
          _tmp = _p$2 >= 55296 && _p$2 <= 56319;
        } else {
          _tmp = false;
        }
        if (_tmp) {
          hi = _e - 1 | 0;
        } else {
          hi = _e;
        }
      }
    }
  }
  return lo >= hi ? new _M0TPC16string10StringView(self, lo, lo) : new _M0TPC16string10StringView(self, lo, hi);
}
function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
  _M0IPB13StringBuilderPB6Logger11write__view(self, _M0MPC16string6String21clamped__view_2einner(value, start, start + len | 0));
}
function _M0IP016_24default__implPB4Show6outputGcE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC14char4CharPB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show6outputGsE(self, logger) {
  logger.method_table.method_0(logger.self, self);
}
function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show6outputGdE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC16double6DoublePB4Show10to__string(self));
}
function _M0MPB4Iter4nextGUsRPC14json4JsonEE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === undefined) {
    self.size_hint = _M0MPB4Iter4nextN6constrS867GUsRPC14json4JsonEE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS866GUsRPC14json4JsonEE;
    }
  }
  return result;
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0MPC14uint4UInt18to__string_2einner(self, radix) {
  return _M0FPB20uint__to__string__js(self, radix);
}
function _M0MPB4Iter4IterGUsRPC14json4JsonEE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS894GUsRPC14json4JsonEE;
  }
  return new _M0TPB4IterGUsRPC14json4JsonEE(f, size_hint$2);
}
function _M0MPC16string10StringView11code__units(self) {
  const _p = self.str.length;
  let _bind;
  if (_p <= 0) {
    _bind = [];
  } else {
    const _p$2 = $make_array_len_and_init(_p, self.str.charCodeAt(0));
    let _tmp = 1;
    while (true) {
      const _p$3 = _tmp;
      if (_p$3 < _p) {
        if (_p$3 >>> 0 < _p$2.length) {
          _p$2[_p$3] = self.str.charCodeAt(_p$3);
        } else {
          $oob();
        }
        _tmp = _p$3 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _bind = _p$2;
  }
  const _bind$2 = self.start;
  const _bind$3 = self.end;
  const _bind$4 = _bind.length;
  const _bind$5 = _bind$2 < 0 ? 0 : _bind$2 > _bind$4 ? _bind$4 : _bind$2;
  const _bind$6 = _bind$3 < 0 ? 0 : _bind$3 > _bind$4 ? _bind$4 : _bind$3;
  return new _M0TPB9ArrayViewGkE(_bind, _bind$5, _bind$6 > _bind$5 ? _bind$6 : _bind$5);
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0MPC16string6String20unsafe__range__equal(self, start, other, other_start, len) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      if (self.charCodeAt(start + i | 0) === other.charCodeAt(other_start + i | 0)) {
      } else {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0IPC16string10StringViewPB2Eq5equal(self, other) {
  const len = self.end - self.start | 0;
  if (len === (other.end - other.start | 0)) {
    if (self.str === other.str && self.start === other.start) {
      return true;
    }
    return _M0MPC16string6String20unsafe__range__equal(self.str, self.start, other.str, other.start, len);
  } else {
    return false;
  }
}
function _M0MPC16string6String19exact__view_2einner(self, start, end) {
  const len = self.length;
  let end$2;
  if (end === undefined) {
    end$2 = len;
  } else {
    const _Some = end;
    const _end = _Some;
    end$2 = _end;
  }
  if (start >= 0 && (start <= end$2 && end$2 <= len)) {
    if (start < len) {
      const _p = self.charCodeAt(start);
      if (!(_p >= 56320 && _p <= 57343)) {
      } else {
        $panic();
      }
    }
    if (end$2 < len) {
      const _p = self.charCodeAt(end$2);
      if (!(_p >= 56320 && _p <= 57343)) {
      } else {
        $panic();
      }
    }
    return new _M0TPC16string10StringView(self, start, end$2);
  } else {
    return $panic();
  }
}
function _M0MPC16string6String24char__length__ge_2einner(self, len, start, end) {
  let end$2;
  if (end === undefined) {
    end$2 = self.length;
  } else {
    const _Some = end;
    end$2 = _Some;
  }
  let _tmp = start;
  let _tmp$2 = 0;
  while (true) {
    const index = _tmp;
    const count = _tmp$2;
    if (index < end$2 && count < len) {
      const c1 = self.charCodeAt(index);
      if (c1 >= 55296 && c1 <= 56319 && (index + 1 | 0) < end$2) {
        const c2 = self.charCodeAt(index + 1 | 0);
        if (c2 >= 56320 && c2 <= 57343) {
          _tmp = index + 2 | 0;
          _tmp$2 = count + 1 | 0;
          continue;
        } else {
          $panic("invalid surrogate pair");
        }
      }
      _tmp = index + 1 | 0;
      _tmp$2 = count + 1 | 0;
      continue;
    } else {
      return count >= len;
    }
  }
}
function _M0MPC16string6String31offset__of__nth__char__backward(self, n, start_offset, end_offset) {
  let _tmp = end_offset;
  let _tmp$2 = 0;
  while (true) {
    const utf16_offset = _tmp;
    const char_count = _tmp$2;
    if ((utf16_offset - 1 | 0) >= start_offset && char_count < n) {
      const c = self.charCodeAt(utf16_offset - 1 | 0);
      if (c >= 56320 && c <= 57343) {
        _tmp = utf16_offset - 2 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      } else {
        _tmp = utf16_offset - 1 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      }
    } else {
      return char_count < n || utf16_offset < start_offset ? undefined : utf16_offset;
    }
  }
}
function _M0MPC16string6String30offset__of__nth__char__forward(self, n, start_offset, end_offset) {
  if (start_offset >= 0 && start_offset <= end_offset) {
    let _tmp = start_offset;
    let _tmp$2 = 0;
    while (true) {
      const utf16_offset = _tmp;
      const char_count = _tmp$2;
      if (utf16_offset < end_offset && char_count < n) {
        const c = self.charCodeAt(utf16_offset);
        if (c >= 55296 && c <= 56319) {
          _tmp = utf16_offset + 2 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        } else {
          _tmp = utf16_offset + 1 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        }
      } else {
        return char_count < n || utf16_offset >= end_offset ? undefined : utf16_offset;
      }
    }
  } else {
    return $panic("Invalid start index");
  }
}
function _M0MPC16string6String29offset__of__nth__char_2einner(self, i, start, end) {
  let end$2;
  if (end === undefined) {
    end$2 = self.length;
  } else {
    const _Some = end;
    end$2 = _Some;
  }
  return i >= 0 ? _M0MPC16string6String30offset__of__nth__char__forward(self, i, start, end$2) : _M0MPC16string6String31offset__of__nth__char__backward(self, -i | 0, start, end$2);
}
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0IPC16string6StringPB4Show10to__string(self) {
  return self;
}
function _M0MPC16string6String6repeat(self, n) {
  if (n < 0) {
    return $panic("negative repeat count");
  } else {
    if (n === 0) {
      return "";
    } else {
      if (n === 1) {
        return self;
      } else {
        const len = self.length;
        const total = Math.imul(len, n) | 0;
        if (len === 0 || (total / n | 0) === len) {
          const buf = _M0MPB13StringBuilder21StringBuilder_2einner(total);
          const str = self;
          let _tmp = 0;
          while (true) {
            const _ = _tmp;
            if (_ < n) {
              buf.val = `${buf.val}${str}`;
              _tmp = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          return buf.val;
        } else {
          return $panic("repeat result too large");
        }
      }
    }
  }
}
function _M0MPC16string10StringView11has__suffix(self, str) {
  const self_len = self.end - self.start | 0;
  const str_len = str.end - str.start | 0;
  if (str_len <= self_len) {
    const start = self_len - str_len | 0;
    return str_len === 0 || self.str.charCodeAt(self.start + start | 0) === str.str.charCodeAt(str.start) ? _M0MPC16string6String20unsafe__range__equal(self.str, self.start + start | 0, str.str, str.start, str_len) : false;
  } else {
    return false;
  }
}
function _M0MPC16string6String11has__suffix(self, str) {
  return _M0MPC16string10StringView11has__suffix(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0MPC16string10StringView13strip__suffix(self, suffix) {
  const self_len = self.end - self.start | 0;
  const suffix_len = suffix.end - suffix.start | 0;
  return self_len >= suffix_len && _M0IPC16string10StringViewPB2Eq5equal(_M0MPC16string10StringView12unsafe__view(self, self_len - suffix_len | 0, self.end - self.start | 0), suffix) ? _M0MPC16string10StringView12unsafe__view(self, 0, self_len - suffix_len | 0) : undefined;
}
function _M0MPC16string6String13strip__suffix(self, suffix) {
  return _M0MPC16string10StringView13strip__suffix(new _M0TPC16string10StringView(self, 0, self.length), suffix);
}
function _M0MPC16string10StringView13strip__prefix(self, prefix) {
  const prefix_len = prefix.end - prefix.start | 0;
  return (self.end - self.start | 0) >= prefix_len && _M0IPC16string10StringViewPB2Eq5equal(_M0MPC16string10StringView12unsafe__view(self, 0, prefix_len), prefix) ? _M0MPC16string10StringView12unsafe__view(self, prefix_len, self.end - self.start | 0) : undefined;
}
function _M0MPC15array5Array13Array_2einnerGyE(capacity) {
  return capacity >= 0 ? (capacity === 0 ? new _M0TPB5ArrayGyE(new Uint8Array([]), 0) : new _M0TPB5ArrayGyE(new Uint8Array(capacity), 0)) : $panic("capacity must be non-negative");
}
function _M0MPC15array5Array13Array_2einnerGRP27ZSY22215gdsii16LayerDensityStatE(capacity) {
  return capacity >= 0 ? (capacity === 0 ? new _M0TPB5ArrayGRP27ZSY22215gdsii16LayerDensityStatE([], 0) : new _M0TPB5ArrayGRP27ZSY22215gdsii16LayerDensityStatE(new Array(capacity), 0)) : $panic("capacity must be non-negative");
}
function _M0MPC15array5Array13Array_2einnerGiE(capacity) {
  return capacity >= 0 ? (capacity === 0 ? new _M0TPB5ArrayGiE([], 0) : new _M0TPB5ArrayGiE(new Array(capacity), 0)) : $panic("capacity must be non-negative");
}
function _M0MPC15array5Array13Array_2einnerGdE(capacity) {
  return capacity >= 0 ? (capacity === 0 ? new _M0TPB5ArrayGdE([], 0) : new _M0TPB5ArrayGdE(new Array(capacity), 0)) : $panic("capacity must be non-negative");
}
function _M0MPC15array5Array13Array_2einnerGORP27ZSY22215gdsii4BBoxE(capacity) {
  return capacity >= 0 ? (capacity === 0 ? new _M0TPB5ArrayGORP27ZSY22215gdsii4BBoxE([], 0) : new _M0TPB5ArrayGORP27ZSY22215gdsii4BBoxE(new Array(capacity), 0)) : $panic("capacity must be non-negative");
}
function _M0FPB23array__growth__capacity(current, len, required) {
  if (required < len) {
    $panic("Array capacity overflow");
  }
  const start = current === 0 ? 8 : current;
  let _tmp = start;
  while (true) {
    const space = _tmp;
    if (space < required) {
      const next = Math.imul(space, 2) | 0;
      if (next <= space) {
        return required;
      }
      _tmp = next;
      continue;
    } else {
      return space;
    }
  }
}
function _M0MPC15array5Array8capacityGyE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGRP27ZSY22215gdsii16LayerDensityStatE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGiE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGdE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGORP27ZSY22215gdsii4BBoxE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array14resize__bufferGyE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = new Uint8Array([]);
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGyE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGRP27ZSY22215gdsii16LayerDensityStatE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGRP27ZSY22215gdsii16LayerDensityStatE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGiE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGdE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGdE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGORP27ZSY22215gdsii4BBoxE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGORP27ZSY22215gdsii4BBoxE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array7reallocGyE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGyE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGyE(self, new_cap);
}
function _M0MPC15array5Array7reallocGRP27ZSY22215gdsii16LayerDensityStatE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGRP27ZSY22215gdsii16LayerDensityStatE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGRP27ZSY22215gdsii16LayerDensityStatE(self, new_cap);
}
function _M0MPC15array5Array7reallocGiE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGiE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGiE(self, new_cap);
}
function _M0MPC15array5Array7reallocGdE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGdE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGdE(self, new_cap);
}
function _M0MPC15array5Array7reallocGORP27ZSY22215gdsii4BBoxE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGORP27ZSY22215gdsii4BBoxE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGORP27ZSY22215gdsii4BBoxE(self, new_cap);
}
function _M0MPC15array5Array4pushGyE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGyE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGRP27ZSY22215gdsii16LayerDensityStatE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGiE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGiE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGdE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGdE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGORP27ZSY22215gdsii4BBoxE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGORP27ZSY22215gdsii4BBoxE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0FPB36string__contains__code__unit__scalar(str, start, end, code) {
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      if (str.charCodeAt(i) === code) {
        return true;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FPB28string__contains__code__unit(str, start, end, code) {
  return _M0FPB36string__contains__code__unit__scalar(str, start, end, code);
}
function _M0MPC16string10StringView20contains__code__unit(self, code) {
  return _M0FPB28string__contains__code__unit(self.str, self.start, self.end, code);
}
function _M0FPB23build__ascii__char__set(chars) {
  let bits0 = 0;
  let bits1 = 0;
  let bits2 = 0;
  let bits3 = 0;
  const _bind = chars.str;
  const _bind$2 = chars.start;
  const _bind$3 = chars.end;
  let _tmp = _bind$2;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind$3) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$4 = _bind.charCodeAt(_string_index);
        if (_bind$4 >= 55296 && _bind$4 <= 56319 && (_string_index + 1 | 0) < _bind$3) {
          const _bind$5 = _bind.charCodeAt(_string_index + 1 | 0);
          if (_bind$5 >= 56320 && _bind$5 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$4 - 55296 | 0, 1024) | 0) + _bind$5 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$4;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$4;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      const code = _decoded_char;
      if (code >>> 0 < 128 >>> 0) {
        const bit = 1 << (code & 31);
        const _bind$4 = code >>> 5 | 0;
        switch (_bind$4) {
          case 0: {
            bits0 = bits0 | bit;
            break;
          }
          case 1: {
            bits1 = bits1 | bit;
            break;
          }
          case 2: {
            bits2 = bits2 | bit;
            break;
          }
          default: {
            bits3 = bits3 | bit;
          }
        }
      } else {
        return undefined;
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return { _0: bits0, _1: bits1, _2: bits2, _3: bits3 };
}
function _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, code) {
  if (code >>> 0 < 128 >>> 0) {
    const bit = 1 << (code & 31);
    const _bind = code >>> 5 | 0;
    switch (_bind) {
      case 0: {
        return (bits0 & bit) !== 0;
      }
      case 1: {
        return (bits1 & bit) !== 0;
      }
      case 2: {
        return (bits2 & bit) !== 0;
      }
      default: {
        return (bits3 & bit) !== 0;
      }
    }
  } else {
    return false;
  }
}
function _M0FPB34string__trim__start__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    let _tmp$2;
    if (pos < end) {
      const _p = str.charCodeAt(pos);
      _tmp$2 = _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, _p);
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return pos;
    }
  }
}
function _M0FPB32string__trim__end__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3) {
  let _tmp = end;
  while (true) {
    const pos = _tmp;
    let _tmp$2;
    if (pos > start) {
      const _p = str.charCodeAt(pos - 1 | 0);
      _tmp$2 = _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, _p);
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      _tmp = pos - 1 | 0;
      continue;
    } else {
      return pos;
    }
  }
}
function _M0FPB26string__trim__start__ascii(str, start, end, _chars, bits0, bits1, bits2, bits3) {
  return _M0FPB34string__trim__start__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3);
}
function _M0FPB24string__trim__end__ascii(str, start, end, _chars, bits0, bits1, bits2, bits3) {
  return _M0FPB32string__trim__end__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3);
}
function _M0MPC16string10StringView14contains__char(self, c) {
  const len = self.end - self.start | 0;
  if (len > 0) {
    const c$2 = c;
    if (c$2 >= 0 && c$2 <= 65535) {
      return _M0MPC16string10StringView20contains__code__unit(self, c$2 & 65535);
    } else {
      if (c$2 < 0) {
        return false;
      } else {
        if (len >= 2) {
          const adj = c$2 - 65536 | 0;
          const high = 55296 + (adj >> 10) | 0;
          if (high <= 65535) {
            const high$2 = high & 65535;
            const low = (56320 + (adj & 1023) | 0) & 65535;
            let _tmp = 0;
            while (true) {
              const i = _tmp;
              if (i < (len - 1 | 0)) {
                if (self.str.charCodeAt(self.start + i | 0) === high$2) {
                  if (self.str.charCodeAt(self.start + (i + 1 | 0) | 0) === low) {
                    return true;
                  }
                  _tmp = i + 2 | 0;
                  continue;
                }
                _tmp = i + 1 | 0;
                continue;
              } else {
                break;
              }
            }
          } else {
            return false;
          }
        } else {
          return false;
        }
      }
    }
    return false;
  } else {
    return false;
  }
}
function _M0MPC16string10StringView24trim__start__with__chars(self, chars) {
  let _tmp = self;
  while (true) {
    const x = _tmp;
    if ((x.end - x.start | 0) === 0) {
      return x;
    } else {
      const _c = _M0MPC16string6String16unsafe__char__at(x.str, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, 0, x.start, x.end));
      const _tmp$2 = x.str;
      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(x.str, 1, x.start, x.end);
      let _tmp$3;
      if (_bind === undefined) {
        _tmp$3 = x.end;
      } else {
        const _Some = _bind;
        _tmp$3 = _Some;
      }
      const _x = new _M0TPC16string10StringView(_tmp$2, _tmp$3, x.end);
      if (_M0MPC16string10StringView14contains__char(chars, _c)) {
        _tmp = _x;
        continue;
      } else {
        return x;
      }
    }
  }
}
function _M0MPC16string10StringView22trim__end__with__chars(self, chars) {
  let _tmp = self;
  while (true) {
    const x = _tmp;
    if ((x.end - x.start | 0) === 0) {
      return x;
    } else {
      const _c = _M0MPC16string6String16unsafe__char__at(x.str, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, -1, x.start, x.end));
      const _x = new _M0TPC16string10StringView(x.str, x.start, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, -1, x.start, x.end));
      if (_M0MPC16string10StringView14contains__char(chars, _c)) {
        _tmp = _x;
        continue;
      } else {
        return x;
      }
    }
  }
}
function _M0MPC16string10StringView12trim_2einner(self, chars) {
  const _bind = _M0FPB23build__ascii__char__set(chars);
  if (_bind === undefined) {
    return _M0MPC16string10StringView22trim__end__with__chars(_M0MPC16string10StringView24trim__start__with__chars(self, chars), chars);
  } else {
    const _Some = _bind;
    const _x = _Some;
    const _bits0 = _x._0;
    const _bits1 = _x._1;
    const _bits2 = _x._2;
    const _bits3 = _x._3;
    const start = _M0FPB26string__trim__start__ascii(self.str, self.start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    const end = _M0FPB24string__trim__end__ascii(self.str, start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    return new _M0TPC16string10StringView(self.str, start, end);
  }
}
function _M0MPC16string6String12trim_2einner(self, chars) {
  return _M0MPC16string10StringView12trim_2einner(new _M0TPC16string10StringView(self, 0, self.length), chars);
}
function _M0MPC16string6String4trim(self, chars$46$opt) {
  let chars;
  if (chars$46$opt === undefined) {
    chars = _M0MPC16string6String4trimN6recordS1493;
  } else {
    const _Some = chars$46$opt;
    chars = _Some;
  }
  return _M0MPC16string6String12trim_2einner(self, chars);
}
function _M0IPC14char4CharPB4Show10to__string(self) {
  return String.fromCodePoint(self);
}
function _M0MPC16string10StringView9get__char(self, idx) {
  if (idx >= 0 && idx < (self.end - self.start | 0)) {
    const c = self.str.charCodeAt(self.start + idx | 0);
    if (c >= 55296 && c <= 56319) {
      if ((idx + 1 | 0) < (self.end - self.start | 0)) {
        const next = self.str.charCodeAt(self.start + (idx + 1 | 0) | 0);
        return next >= 56320 && next <= 57343 ? _M0FPB32code__point__of__surrogate__pair(c, next) : -1;
      } else {
        return -1;
      }
    } else {
      return c >= 56320 && c <= 57343 ? -1 : c;
    }
  } else {
    return -1;
  }
}
function _M0IPC16string6StringPB12ToStringView16to__string__view(self) {
  return new _M0TPC16string10StringView(self, 0, self.length);
}
function _M0FPB19join__string__viewsGRPC16string10StringViewE(parts, separator) {
  if ((parts.end - parts.start | 0) === 0) {
    return "";
  } else {
    if ((parts.end - parts.start | 0) === 1) {
      const _one = parts.buf[parts.start];
      return _M0MPC16string10StringView9to__owned(_one);
    } else {
      const _first = parts.buf[parts.start];
      const _x_buf = parts.buf;
      const _x_start = 1 + parts.start | 0;
      const _x_end = parts.end;
      const separator$2 = _M0MPC16string10StringView9to__owned(separator);
      let result = _M0MPC16string10StringView9to__owned(_first);
      const _bind = _x_end - _x_start | 0;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind) {
          const part = _x_buf[_x_start + _ | 0];
          result = `${result}${separator$2}`;
          result = `${result}${_M0MPC16string10StringView9to__owned(part)}`;
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return result;
    }
  }
}
function _M0FPB19join__string__viewsGsE(parts, separator) {
  if ((parts.end - parts.start | 0) === 0) {
    return "";
  } else {
    if ((parts.end - parts.start | 0) === 1) {
      const _one = parts.buf[parts.start];
      return _M0MPC16string10StringView9to__owned(_M0IPC16string6StringPB12ToStringView16to__string__view(_one));
    } else {
      const _first = parts.buf[parts.start];
      const _x_buf = parts.buf;
      const _x_start = 1 + parts.start | 0;
      const _x_end = parts.end;
      const separator$2 = _M0MPC16string10StringView9to__owned(separator);
      let result = _M0MPC16string10StringView9to__owned(_M0IPC16string6StringPB12ToStringView16to__string__view(_first));
      const _bind = _x_end - _x_start | 0;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind) {
          const part = _x_buf[_x_start + _ | 0];
          result = `${result}${separator$2}`;
          result = `${result}${_M0MPC16string10StringView9to__owned(_M0IPC16string6StringPB12ToStringView16to__string__view(part))}`;
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return result;
    }
  }
}
function _M0MPC14byte4Byte10to__uint64(self) {
  return BigInt.asUintN(64, BigInt(self >>> 0));
}
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0MPC15array9ArrayView4iterGsE(self) {
  const i = new _M0TPB8MutLocalGiE(0);
  const len = self.end - self.start | 0;
  return _M0MPB4Iter4IterGUsRPC14json4JsonEE(() => {
    if (i.val < len) {
      const elem = self.buf[self.start + i.val | 0];
      i.val = i.val + 1 | 0;
      return elem;
    } else {
      return undefined;
    }
  }, len);
}
function _M0MPC15array5Array4iterGsE(self) {
  return _M0MPC15array9ArrayView4iterGsE(new _M0TPB9ArrayViewGsE(self.buf, 0, self.len));
}
function _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(len) {
  return new _M0TPB5ArrayGRPC15debug13ContentParensE(new Array(len), len);
}
function _M0MPC15array9ArrayView4joinGRPC16string10StringViewE(self, separator) {
  return _M0FPB19join__string__viewsGRPC16string10StringViewE(self, separator);
}
function _M0MPC15array9ArrayView4joinGsE(self, separator) {
  return _M0FPB19join__string__viewsGsE(self, separator);
}
function _M0MPC16option6Option10unwrap__orGRPB5ArrayGRP27ZSY22215gdsii11FlatPolygonEE(self, default$$) {
  if (self === undefined) {
    return default$$;
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
  }
}
function _M0MPC16option6Option10unwrap__orGcE(self, default$$) {
  if (self === -1) {
    return default$$;
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
  }
}
function _M0MPC16option6Option10unwrap__orGiE(self, default$$) {
  if (self === undefined) {
    return default$$;
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
  }
}
function _M0MPC16option6Option10unwrap__orGdE(self, default$$) {
  if (self.$tag === 1) {
    const _Some = self;
    const _t = _Some._0;
    return _t;
  } else {
    return default$$;
  }
}
function _M0MPC16option6Option3mapGRPC16string10StringViewsE(self, f) {
  if (self === undefined) {
    return undefined;
  } else {
    const _Some = self;
    const _t = _Some;
    return f(_t);
  }
}
function _M0MPC15array5Array31unsafe__make__and__blit_2einnerGsE(src, allocate_len, len, src_offset, dst_offset) {
  return new _M0TPB5ArrayGsE(_M0MPB18UninitializedArray23make__and__blit_2einnerGRP27ZSY22215gdsii16LayerDensityStatE(src, allocate_len, len, src_offset, dst_offset), allocate_len);
}
function _M0FPB21calc__grow__threshold(capacity) {
  return (Math.imul(capacity / 16 | 0, 13) | 0) + ((Math.imul(capacity % 16 | 0, 13) | 0) / 16 | 0) | 0;
}
function _M0MPC13int3Int20next__power__of__two(self) {
  if (self >= 0) {
    if (self <= 1) {
      return 1;
    }
    if (self > 1073741824) {
      return 1073741824;
    }
    return (2147483647 >> (Math.clz32(self - 1 | 0) - 1 | 0)) + 1 | 0;
  } else {
    return $panic();
  }
}
function _M0FPB8new__mapGsRPC14json4JsonE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsRPC14json4JsonE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGsiE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsiE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGibE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGibE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGsbE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsbE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGUiiEiE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGUiiEiE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGUiiEdE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGUiiEdE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGUssEbE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGUssEbE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGUiiEbE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGUiiEbE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB21capacity__for__length(length) {
  if (length <= _M0FPB21calc__grow__threshold(1073741824)) {
    let capacity = _M0MPC13int3Int20next__power__of__two(length);
    if (length > _M0FPB21calc__grow__threshold(capacity)) {
      capacity = Math.imul(capacity, 2) | 0;
    }
    return capacity;
  } else {
    return $panic("Map capacity overflow");
  }
}
function _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGibE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGUiiEiE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGUiiEdE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGUssEbE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGUiiEbE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map10set__entryGsRPC14json4JsonE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGsiE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGibE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGsbE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGUiiEiE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGUiiEdE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGUssEbE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGUiiEbE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsRPC14json4JsonE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsRPC14json4JsonE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGsiE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsiE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsiE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGibE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGibE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGibE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGsbE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsbE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsbE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGUiiEiE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGUiiEiE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGUiiEiE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGUiiEdE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGUiiEdE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGUiiEdE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGUssEbE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGUssEbE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGUssEbE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGUiiEbE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGUiiEbE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGUiiEbE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsRPC14json4JsonE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsiE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsiE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsiE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsiE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGibE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGibE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGibE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGibE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsbE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsbE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsbE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsbE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGUiiEiE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGUiiEiE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGUiiEiE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGUiiEiE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGUiiEdE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGUiiEdE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGUiiEdE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGUiiEdE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGUssEbE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGUssEbE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGUssEbE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGUssEbE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGUiiEbE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGUiiEbE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGUiiEbE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGUiiEbE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map4growGsRPC14json4JsonE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsRPC14json4JsonE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGsiE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsiE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGibE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGibE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGsbE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsbE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGUiiEiE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGUiiEiE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGUiiEdE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGUiiEdE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGUssEbE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGUssEbE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGUiiEbE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGUiiEbE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRPC14json4JsonE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRPC14json4JsonE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRPC14json4JsonE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRPC14json4JsonE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRPC14json4JsonE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGUiiERPB5ArrayGUiRP27ZSY22215gdsii4BBoxEEE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRPC14json4JsonE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGUiiERPB5ArrayGUiRP27ZSY22215gdsii4BBoxEEE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      let _tmp$3;
      if (_curr_entry.hash === hash) {
        const _p = _curr_entry.key;
        _tmp$3 = _p._0 === key._0 && _p._1 === key._1;
      } else {
        _tmp$3 = false;
      }
      if (_tmp$3) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRPC14json4JsonE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGUiiERPB5ArrayGUiRP27ZSY22215gdsii4BBoxEEE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsiE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsiE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsiE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsiE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsiE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsiE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGUiiERPB5ArrayGRP27ZSY22215gdsii11FlatPolygonEE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRPC14json4JsonE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGUiiERPB5ArrayGRP27ZSY22215gdsii11FlatPolygonEE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      let _tmp$3;
      if (_curr_entry.hash === hash) {
        const _p = _curr_entry.key;
        _tmp$3 = _p._0 === key._0 && _p._1 === key._1;
      } else {
        _tmp$3 = false;
      }
      if (_tmp$3) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRPC14json4JsonE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGUiiERPB5ArrayGRP27ZSY22215gdsii11FlatPolygonEE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGibE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGibE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGibE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGibE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGibE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGibE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGibE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGibE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRPB5ArrayGsEE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRPC14json4JsonE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRPB5ArrayGsEE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRPC14json4JsonE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRPB5ArrayGsEE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsbE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsbE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsbE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsbE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsbE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsbE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRP27ZSY22215gdsii7GdsCellE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRPC14json4JsonE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRP27ZSY22215gdsii7GdsCellE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRPC14json4JsonE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRP27ZSY22215gdsii7GdsCellE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGUiiEiE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGUiiEiE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGUiiEiE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGUiiEiE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      let _tmp$3;
      if (_curr_entry.hash === hash) {
        const _p = _curr_entry.key;
        _tmp$3 = _p._0 === key._0 && _p._1 === key._1;
      } else {
        _tmp$3 = false;
      }
      if (_tmp$3) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGUiiEiE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGUiiEiE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGUiiEiE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGUiiEiE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGUiiEdE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGUiiEdE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGUiiEdE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGUiiEdE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      let _tmp$3;
      if (_curr_entry.hash === hash) {
        const _p = _curr_entry.key;
        _tmp$3 = _p._0 === key._0 && _p._1 === key._1;
      } else {
        _tmp$3 = false;
      }
      if (_tmp$3) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGUiiEdE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGUiiEdE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGUiiEdE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGUiiEdE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGUssEbE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGUssEbE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGUssEbE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGUssEbE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      let _tmp$3;
      if (_curr_entry.hash === hash) {
        const _p = _curr_entry.key;
        _tmp$3 = _p._0 === key._0 && _p._1 === key._1;
      } else {
        _tmp$3 = false;
      }
      if (_tmp$3) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGUssEbE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGUssEbE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGUssEbE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGUssEbE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGUiiEbE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGUiiEbE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGUiiEbE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGUiiEbE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      let _tmp$3;
      if (_curr_entry.hash === hash) {
        const _p = _curr_entry.key;
        _tmp$3 = _p._0 === key._0 && _p._1 === key._1;
      } else {
        _tmp$3 = false;
      }
      if (_tmp$3) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGUiiEbE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGUiiEbE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGUiiEbE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGUiiEbE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGUiiERP27ZSY22215gdsii4BBoxE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRPC14json4JsonE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGUiiERP27ZSY22215gdsii4BBoxE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      let _tmp$3;
      if (_curr_entry.hash === hash) {
        const _p = _curr_entry.key;
        _tmp$3 = _p._0 === key._0 && _p._1 === key._1;
      } else {
        _tmp$3 = false;
      }
      if (_tmp$3) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRPC14json4JsonE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGUiiERP27ZSY22215gdsii4BBoxE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGUiiERPB5ArrayGiEE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRPC14json4JsonE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGUiiERPB5ArrayGiEE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      let _tmp$3;
      if (_curr_entry.hash === hash) {
        const _p = _curr_entry.key;
        _tmp$3 = _p._0 === key._0 && _p._1 === key._1;
      } else {
        _tmp$3 = false;
      }
      if (_tmp$3) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRPC14json4JsonE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGUiiERPB5ArrayGiEE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3setGsRPC14json4JsonE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRPC14json4JsonE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGUiiERPB5ArrayGUiRP27ZSY22215gdsii4BBoxEEE(self, key, value) {
  _M0MPB3Map15set__with__hashGUiiERPB5ArrayGUiRP27ZSY22215gdsii4BBoxEEE(self, key, value, _M0IP016_24default__implPB4Hash4hashGUiiEE(key));
}
function _M0MPB3Map3setGsiE(self, key, value) {
  _M0MPB3Map15set__with__hashGsiE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGUiiERPB5ArrayGRP27ZSY22215gdsii11FlatPolygonEE(self, key, value) {
  _M0MPB3Map15set__with__hashGUiiERPB5ArrayGRP27ZSY22215gdsii11FlatPolygonEE(self, key, value, _M0IP016_24default__implPB4Hash4hashGUiiEE(key));
}
function _M0MPB3Map3setGibE(self, key, value) {
  _M0MPB3Map15set__with__hashGibE(self, key, value, _M0IPC13int3IntPB4Hash4hash(key));
}
function _M0MPB3Map3setGsRPB5ArrayGsEE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRPB5ArrayGsEE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsbE(self, key, value) {
  _M0MPB3Map15set__with__hashGsbE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsRP27ZSY22215gdsii7GdsCellE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRP27ZSY22215gdsii7GdsCellE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGUiiEiE(self, key, value) {
  _M0MPB3Map15set__with__hashGUiiEiE(self, key, value, _M0IP016_24default__implPB4Hash4hashGUiiEE(key));
}
function _M0MPB3Map3setGUiiEdE(self, key, value) {
  _M0MPB3Map15set__with__hashGUiiEdE(self, key, value, _M0IP016_24default__implPB4Hash4hashGUiiEE(key));
}
function _M0MPB3Map3setGUssEbE(self, key, value) {
  _M0MPB3Map15set__with__hashGUssEbE(self, key, value, _M0IP016_24default__implPB4Hash4hashGUssEE(key));
}
function _M0MPB3Map3setGUiiEbE(self, key, value) {
  _M0MPB3Map15set__with__hashGUiiEbE(self, key, value, _M0IP016_24default__implPB4Hash4hashGUiiEE(key));
}
function _M0MPB3Map3setGUiiERP27ZSY22215gdsii4BBoxE(self, key, value) {
  _M0MPB3Map15set__with__hashGUiiERP27ZSY22215gdsii4BBoxE(self, key, value, _M0IP016_24default__implPB4Hash4hashGUiiEE(key));
}
function _M0MPB3Map3setGUiiERPB5ArrayGiEE(self, key, value) {
  _M0MPB3Map15set__with__hashGUiiERPB5ArrayGiEE(self, key, value, _M0IP016_24default__implPB4Hash4hashGUiiEE(key));
}
function _M0MPB3Map3MapGsRPC14json4JsonE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsRPC14json4JsonE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRPC14json4JsonE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGUiiERPB5ArrayGUiRP27ZSY22215gdsii4BBoxEEE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsRPC14json4JsonE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGUiiERPB5ArrayGUiRP27ZSY22215gdsii4BBoxEEE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsiE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsiE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsiE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGUiiERPB5ArrayGRP27ZSY22215gdsii11FlatPolygonEE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsRPC14json4JsonE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGUiiERPB5ArrayGRP27ZSY22215gdsii11FlatPolygonEE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGibE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGibE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGibE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsRPB5ArrayGsEE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsRPC14json4JsonE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRPB5ArrayGsEE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsbE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsbE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsbE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsRP27ZSY22215gdsii7GdsCellE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsRPC14json4JsonE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRP27ZSY22215gdsii7GdsCellE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGUiiEiE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGUiiEiE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGUiiEiE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGUiiEdE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGUiiEdE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGUiiEdE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGUssEbE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGUssEbE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGUssEbE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGUiiEbE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGUiiEbE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGUiiEbE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGUiiERP27ZSY22215gdsii4BBoxE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsRPC14json4JsonE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGUiiERP27ZSY22215gdsii4BBoxE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGUiiERPB5ArrayGiEE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsRPC14json4JsonE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGUiiERPB5ArrayGiEE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3getGUiiERPB5ArrayGUiRP27ZSY22215gdsii4BBoxEEE(self, key) {
  const hash = _M0IP016_24default__implPB4Hash4hashGUiiEE(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      let _tmp$3;
      if (_entry.hash === hash) {
        const _p = _entry.key;
        _tmp$3 = _p._0 === key._0 && _p._1 === key._1;
      } else {
        _tmp$3 = false;
      }
      if (_tmp$3) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsiE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsRPC14json4JsonE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGUiiERPB5ArrayGRP27ZSY22215gdsii11FlatPolygonEE(self, key) {
  const hash = _M0IP016_24default__implPB4Hash4hashGUiiEE(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      let _tmp$3;
      if (_entry.hash === hash) {
        const _p = _entry.key;
        _tmp$3 = _p._0 === key._0 && _p._1 === key._1;
      } else {
        _tmp$3 = false;
      }
      if (_tmp$3) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsRPB5ArrayGsEE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsRP27ZSY22215gdsii7GdsCellE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGUiiEiE(self, key) {
  const hash = _M0IP016_24default__implPB4Hash4hashGUiiEE(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      let _tmp$3;
      if (_entry.hash === hash) {
        const _p = _entry.key;
        _tmp$3 = _p._0 === key._0 && _p._1 === key._1;
      } else {
        _tmp$3 = false;
      }
      if (_tmp$3) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGUiiEdE(self, key) {
  const hash = _M0IP016_24default__implPB4Hash4hashGUiiEE(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return _M0DTPC16option6OptionGdE4None__;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      let _tmp$3;
      if (_entry.hash === hash) {
        const _p = _entry.key;
        _tmp$3 = _p._0 === key._0 && _p._1 === key._1;
      } else {
        _tmp$3 = false;
      }
      if (_tmp$3) {
        return new _M0DTPC16option6OptionGdE4Some(_entry.value);
      }
      if (i > _entry.psl) {
        return _M0DTPC16option6OptionGdE4None__;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGUiiERP27ZSY22215gdsii4BBoxE(self, key) {
  const hash = _M0IP016_24default__implPB4Hash4hashGUiiEE(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      let _tmp$3;
      if (_entry.hash === hash) {
        const _p = _entry.key;
        _tmp$3 = _p._0 === key._0 && _p._1 === key._1;
      } else {
        _tmp$3 = false;
      }
      if (_tmp$3) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGUiiERPB5ArrayGiEE(self, key) {
  const hash = _M0IP016_24default__implPB4Hash4hashGUiiEE(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      let _tmp$3;
      if (_entry.hash === hash) {
        const _p = _entry.key;
        _tmp$3 = _p._0 === key._0 && _p._1 === key._1;
      } else {
        _tmp$3 = false;
      }
      if (_tmp$3) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map8containsGsRPC14json4JsonE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return true;
      }
      if (i > _entry.psl) {
        return false;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map8containsGsiE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return true;
      }
      if (i > _entry.psl) {
        return false;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map8containsGibE(self, key) {
  const hash = _M0IPC13int3IntPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return true;
      }
      if (i > _entry.psl) {
        return false;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map8containsGsbE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return true;
      }
      if (i > _entry.psl) {
        return false;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map8containsGsRP27ZSY22215gdsii7GdsCellE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return true;
      }
      if (i > _entry.psl) {
        return false;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map8containsGUssEbE(self, key) {
  const hash = _M0IP016_24default__implPB4Hash4hashGUssEE(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      let _tmp$3;
      if (_entry.hash === hash) {
        const _p = _entry.key;
        _tmp$3 = _p._0 === key._0 && _p._1 === key._1;
      } else {
        _tmp$3 = false;
      }
      if (_tmp$3) {
        return true;
      }
      if (i > _entry.psl) {
        return false;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map8containsGUiiEbE(self, key) {
  const hash = _M0IP016_24default__implPB4Hash4hashGUiiEE(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      let _tmp$3;
      if (_entry.hash === hash) {
        const _p = _entry.key;
        _tmp$3 = _p._0 === key._0 && _p._1 === key._1;
      } else {
        _tmp$3 = false;
      }
      if (_tmp$3) {
        return true;
      }
      if (i > _entry.psl) {
        return false;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map13remove__entryGsbE(self, entry) {
  const _bind = entry.prev;
  if (_bind === -1) {
    self.head = entry.next;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry.next;
  }
  const _bind$2 = entry.next;
  if (_bind$2 === undefined) {
    self.tail = entry.prev;
    return;
  } else {
    const _Some = _bind$2;
    const _next = _Some;
    _next.prev = entry.prev;
    return;
  }
}
function _M0MPB3Map11shift__backGsbE(self, idx) {
  let _tmp = idx;
  while (true) {
    const cur = _tmp;
    const next = cur + 1 & self.capacity_mask;
    _L: {
      const _bind = self.entries[next];
      if (_bind === undefined) {
        break _L;
      } else {
        const _Some = _bind;
        const _x = _Some;
        const _x$2 = _x.psl;
        if (_x$2 === 0) {
          break _L;
        } else {
          _x.psl = _x.psl - 1 | 0;
          _M0MPB3Map10set__entryGsbE(self, _x, cur);
          _tmp = next;
          continue;
        }
      }
    }
    self.entries[cur] = undefined;
    return;
  }
}
function _M0MPB3Map18remove__with__hashGsbE(self, key, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        _M0MPB3Map13remove__entryGsbE(self, _entry);
        _M0MPB3Map11shift__backGsbE(self, idx);
        self.size = self.size - 1 | 0;
        return;
      }
      if (i > _entry.psl) {
        return;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map6removeGsbE(self, key) {
  _M0MPB3Map18remove__with__hashGsbE(self, key, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map4iterGsRPC14json4JsonE(self) {
  const curr_entry = new _M0TPB8MutLocalGORPB5EntryGsRPC14json4JsonEE(self.head);
  const len = self.size;
  const remaining = new _M0TPB8MutLocalGiE(len);
  return _M0MPB4Iter4IterGUsRPC14json4JsonEE(() => {
    _L: {
      if (remaining.val > 0) {
        const _bind = curr_entry.val;
        if (_bind === undefined) {
          break _L;
        } else {
          const _Some = _bind;
          const _x = _Some;
          const _key = _x.key;
          const _value = _x.value;
          const _next = _x.next;
          curr_entry.val = _next;
          remaining.val = remaining.val - 1 | 0;
          return { _0: _key, _1: _value };
        }
      } else {
        break _L;
      }
    }
    return undefined;
  }, len);
}
function _M0MPB3Map4iterGUiiEiE(self) {
  const curr_entry = new _M0TPB8MutLocalGORPB5EntryGUiiEiEE(self.head);
  const len = self.size;
  const remaining = new _M0TPB8MutLocalGiE(len);
  return _M0MPB4Iter4IterGUsRPC14json4JsonEE(() => {
    _L: {
      if (remaining.val > 0) {
        const _bind = curr_entry.val;
        if (_bind === undefined) {
          break _L;
        } else {
          const _Some = _bind;
          const _x = _Some;
          const _key = _x.key;
          const _value = _x.value;
          const _next = _x.next;
          curr_entry.val = _next;
          remaining.val = remaining.val - 1 | 0;
          return { _0: _key, _1: _value };
        }
      } else {
        break _L;
      }
    }
    return undefined;
  }, len);
}
function _M0MPB3Map5iter2GUiiEiE(self) {
  return _M0MPB3Map4iterGUiiEiE(self);
}
function _M0MPB5Iter24nextGUiiEiE(self) {
  return _M0MPB4Iter4nextGUsRPC14json4JsonEE(self);
}
function _M0MPB6Hasher15combine__string(self, value) {
  const _bind = value.length;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      _M0MPB6Hasher13combine__uint(self, value.charCodeAt(i));
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0IPC16string6StringPB4Hash13hash__combine(self, hasher) {
  _M0MPB6Hasher15combine__string(hasher, self);
}
function _M0IPC16string6StringPB4Hash4hash(self) {
  let acc = (_M0FPB4seed >>> 0) + (374761393 >>> 0) | 0;
  const _bind = self.length;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      acc = (acc >>> 0) + (4 >>> 0) | 0;
      const v = self.charCodeAt(i);
      acc = _M0FPB13consume4__acc(acc, v);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FPB13finalize__acc(acc);
}
function _M0IPC13int3IntPB4Hash13hash__combine(self, hasher) {
  _M0MPB6Hasher12combine__int(hasher, self);
}
function _M0IPC13int3IntPB4Hash4hash(self) {
  const acc = (((_M0FPB4seed >>> 0) + (374761393 >>> 0) | 0) >>> 0) + (4 >>> 0) | 0;
  return _M0FPB13finalize__acc(_M0FPB13consume4__acc(acc, self));
}
function _M0MPC15array10FixedArray23unsafe__make__and__blitGyE(src, allocate_len, init, src_offset, dst_offset, blit_len) {
  const dst = $makebytes(allocate_len, init);
  _M0MPC15array10FixedArray12unsafe__blitGyE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPC15array10FixedArray23make__and__blit_2einnerGyE(src, allocate_len, init, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPC15array10FixedArray23unsafe__make__and__blitGyE(src, allocate_len, init, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPC16double6Double7to__int(self) {
  return self !== self ? 0 : self >= 2147483647 ? 2147483647 : self <= -2147483648 ? -2147483648 : self | 0;
}
function _M0MPC16double6Double5floor(_tmp) {
  return Math.floor(_tmp);
}
function _M0MPC16double6Double5round(_tmp) {
  return Math.round(_tmp);
}
function _M0IPC16double6DoublePB4Show10to__string(self) {
  return String(self);
}
function _M0MPC14char4Char7to__hex(char) {
  const code = char;
  return code >= 0 && code <= 255 ? _M0MPC14byte4Byte7to__hex(code & 255) : code <= 65535 ? `${_M0MPC14byte4Byte7to__hex(code >> 8 & 255)}${_M0MPC14byte4Byte7to__hex(code & 255)}` : `${_M0MPC14byte4Byte7to__hex(code >> 16 & 255)}${_M0MPC14byte4Byte7to__hex(code >> 8 & 255)}${_M0MPC14byte4Byte7to__hex(code & 255)}`;
}
function _M0MPC14char4Char11is__control(self) {
  return self >= 0 && self <= 31 ? true : self >= 127 && self <= 159;
}
function _M0MPC14char4Char13is__printable(self) {
  if (_M0MPC14char4Char11is__control(self)) {
    return false;
  }
  const self$2 = self;
  _L: {
    _L$2: {
      if (self$2 >= 57344 && self$2 <= 63743) {
        break _L$2;
      } else {
        if (self$2 >= 983040 && self$2 <= 1048573) {
          break _L$2;
        } else {
          if (self$2 >= 1048576 && self$2 <= 1114109) {
            break _L$2;
          }
        }
      }
      break _L;
    }
    return false;
  }
  _L$2: {
    _L$3: {
      if (self$2 === 173) {
        break _L$3;
      } else {
        if (self$2 >= 1536 && self$2 <= 1541) {
          break _L$3;
        } else {
          if (self$2 === 1564) {
            break _L$3;
          } else {
            if (self$2 === 1757) {
              break _L$3;
            } else {
              if (self$2 === 1807) {
                break _L$3;
              } else {
                if (self$2 >= 2192 && self$2 <= 2193) {
                  break _L$3;
                } else {
                  if (self$2 === 2274) {
                    break _L$3;
                  } else {
                    if (self$2 === 6158) {
                      break _L$3;
                    } else {
                      if (self$2 >= 8203 && self$2 <= 8207) {
                        break _L$3;
                      } else {
                        if (self$2 >= 8234 && self$2 <= 8238) {
                          break _L$3;
                        } else {
                          if (self$2 >= 8288 && self$2 <= 8292) {
                            break _L$3;
                          } else {
                            if (self$2 >= 8294 && self$2 <= 8303) {
                              break _L$3;
                            } else {
                              if (self$2 === 65279) {
                                break _L$3;
                              } else {
                                if (self$2 >= 65529 && self$2 <= 65531) {
                                  break _L$3;
                                } else {
                                  if (self$2 === 69821) {
                                    break _L$3;
                                  } else {
                                    if (self$2 === 69837) {
                                      break _L$3;
                                    } else {
                                      if (self$2 >= 78896 && self$2 <= 78911) {
                                        break _L$3;
                                      } else {
                                        if (self$2 >= 113824 && self$2 <= 113827) {
                                          break _L$3;
                                        } else {
                                          if (self$2 >= 119155 && self$2 <= 119162) {
                                            break _L$3;
                                          } else {
                                            if (self$2 === 917505) {
                                              break _L$3;
                                            } else {
                                              if (self$2 >= 917536 && self$2 <= 917631) {
                                                break _L$3;
                                              }
                                            }
                                          }
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
      break _L$2;
    }
    return false;
  }
  if (55296 <= self$2 && self$2 <= 57343) {
    return false;
  }
  if (self$2 === 8232 || self$2 === 8233) {
    return false;
  }
  _L$3: {
    _L$4: {
      if (self$2 >= 64976 && self$2 <= 65007) {
        break _L$4;
      } else {
        if (self$2 >= 65534 && self$2 <= 65535) {
          break _L$4;
        } else {
          if (self$2 >= 131070 && self$2 <= 131071) {
            break _L$4;
          } else {
            if (self$2 >= 196606 && self$2 <= 196607) {
              break _L$4;
            } else {
              if (self$2 >= 262142 && self$2 <= 262143) {
                break _L$4;
              } else {
                if (self$2 >= 327678 && self$2 <= 327679) {
                  break _L$4;
                } else {
                  if (self$2 >= 393214 && self$2 <= 393215) {
                    break _L$4;
                  } else {
                    if (self$2 >= 458750 && self$2 <= 458751) {
                      break _L$4;
                    } else {
                      if (self$2 >= 524286 && self$2 <= 524287) {
                        break _L$4;
                      } else {
                        if (self$2 >= 589822 && self$2 <= 589823) {
                          break _L$4;
                        } else {
                          if (self$2 >= 655358 && self$2 <= 655359) {
                            break _L$4;
                          } else {
                            if (self$2 >= 720894 && self$2 <= 720895) {
                              break _L$4;
                            } else {
                              if (self$2 >= 786430 && self$2 <= 786431) {
                                break _L$4;
                              } else {
                                if (self$2 >= 851966 && self$2 <= 851967) {
                                  break _L$4;
                                } else {
                                  if (self$2 >= 917502 && self$2 <= 917503) {
                                    break _L$4;
                                  } else {
                                    if (self$2 >= 983038 && self$2 <= 983039) {
                                      break _L$4;
                                    } else {
                                      if (self$2 >= 1048574 && self$2 <= 1048575) {
                                        break _L$4;
                                      } else {
                                        if (self$2 >= 1114110 && self$2 <= 1114111) {
                                          break _L$4;
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
      break _L$3;
    }
    return false;
  }
  return true;
}
function _M0MPC14char4Char18escape__to_2einner(self, logger, quote) {
  if (quote) {
    logger.method_table.method_3(logger.self, 39);
  }
  _L: {
    _L$2: {
      if (self === 39) {
        break _L$2;
      } else {
        if (self === 92) {
          break _L$2;
        } else {
          if (self === 10) {
            logger.method_table.method_0(logger.self, "\\n");
          } else {
            if (self === 13) {
              logger.method_table.method_0(logger.self, "\\r");
            } else {
              if (self === 8) {
                logger.method_table.method_0(logger.self, "\\b");
              } else {
                if (self === 9) {
                  logger.method_table.method_0(logger.self, "\\t");
                } else {
                  if (self >= 32 && self <= 126) {
                    logger.method_table.method_3(logger.self, self);
                  } else {
                    if (!_M0MPC14char4Char13is__printable(self)) {
                      logger.method_table.method_0(logger.self, "\\u{");
                      logger.method_table.method_4(logger.self, { self: _M0MPC14char4Char7to__hex(self), method_table: _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
                      logger.method_table.method_0(logger.self, "}");
                    } else {
                      logger.method_table.method_3(logger.self, self);
                    }
                  }
                }
              }
            }
          }
        }
      }
      break _L;
    }
    logger.method_table.method_3(logger.self, 92);
    logger.method_table.method_3(logger.self, self);
  }
  if (quote) {
    logger.method_table.method_3(logger.self, 39);
    return;
  } else {
    return;
  }
}
function _M0MPC14char4Char14escape_2einner(self, quote) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPC14char4Char18escape__to_2einner(self, { self: buf, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger }, quote);
  return buf.val;
}
function _M0MPC15bytes5Bytes11from__array(arr) {
  const len = arr.end - arr.start | 0;
  if (len === 0) {
    return $bytes_literal$0;
  }
  const result = _M0MPB18UninitializedArray23unsafe__make__and__blitGyE(arr.buf, len, arr.start, 0, len);
  return result;
}
function _M0MPC15array12MutArrayView4swapGUiiEE(arr, i, j) {
  const temp = arr.buf[arr.start + i | 0];
  arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
  arr.buf[arr.start + j | 0] = temp;
}
function _M0MPC15array12MutArrayView4swapGdE(arr, i, j) {
  const temp = arr.buf[arr.start + i | 0];
  arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
  arr.buf[arr.start + j | 0] = temp;
}
function _M0MPC15array12MutArrayView5sliceGUiiEE(arr, start, end) {
  const _bind = arr.end - arr.start | 0;
  if (start < 0 || (start > end || end > _bind)) {
    $panic();
  }
  return new _M0TPB12MutArrayViewGUiiEE(arr.buf, start + arr.start | 0, end + arr.start | 0);
}
function _M0MPC15array12MutArrayView5sliceGdE(arr, start, end) {
  const _bind = arr.end - arr.start | 0;
  if (start < 0 || (start > end || end > _bind)) {
    $panic();
  }
  return new _M0TPB12MutArrayViewGdE(arr.buf, start + arr.start | 0, end + arr.start | 0);
}
function _M0MPC15array12MutArrayView14rev__in__placeGUiiEE(arr) {
  const len = arr.end - arr.start | 0;
  const mid_len = len / 2 | 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < mid_len) {
      const j = (len - i | 0) - 1 | 0;
      const temp = arr.buf[arr.start + i | 0];
      arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
      arr.buf[arr.start + j | 0] = temp;
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0MPC15array12MutArrayView14rev__in__placeGdE(arr) {
  const len = arr.end - arr.start | 0;
  const mid_len = len / 2 | 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < mid_len) {
      const j = (len - i | 0) - 1 | 0;
      const temp = arr.buf[arr.start + i | 0];
      arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
      arr.buf[arr.start + j | 0] = temp;
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB17fixed__get__limit(len) {
  let _tmp = len;
  let _tmp$2 = 0;
  while (true) {
    const len$2 = _tmp;
    const limit = _tmp$2;
    if (len$2 > 0) {
      _tmp = len$2 / 2 | 0;
      _tmp$2 = limit + 1 | 0;
      continue;
    } else {
      return limit;
    }
  }
}
function _M0FPB23fixed__bubble__sort__byGUiiEE(arr, cmp) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      let _tmp$2 = i;
      while (true) {
        const j = _tmp$2;
        if (j > 0 && cmp(arr.buf[arr.start + (j - 1 | 0) | 0], arr.buf[arr.start + j | 0]) > 0) {
          _M0MPC15array12MutArrayView4swapGUiiEE(arr, j, j - 1 | 0);
          _tmp$2 = j - 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB23fixed__bubble__sort__byGdE(arr, cmp) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      let _tmp$2 = i;
      while (true) {
        const j = _tmp$2;
        if (j > 0 && cmp(arr.buf[arr.start + (j - 1 | 0) | 0], arr.buf[arr.start + j | 0]) > 0) {
          _M0MPC15array12MutArrayView4swapGdE(arr, j, j - 1 | 0);
          _tmp$2 = j - 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB24fixed__choose__pivot__byN7sort__2S3015GUiiEE(_env, a, b) {
  const swaps = _env._2;
  const cmp = _env._1;
  const arr = _env._0;
  if (cmp(arr.buf[arr.start + a | 0], arr.buf[arr.start + b | 0]) > 0) {
    _M0MPC15array12MutArrayView4swapGUiiEE(arr, a, b);
    swaps.val = swaps.val + 1 | 0;
    return;
  } else {
    return;
  }
}
function _M0FPB24fixed__choose__pivot__byN7sort__3S3016GUiiEE(_env, a, b, c) {
  _M0FPB24fixed__choose__pivot__byN7sort__2S3015GUiiEE(_env, a, b);
  _M0FPB24fixed__choose__pivot__byN7sort__2S3015GUiiEE(_env, b, c);
  _M0FPB24fixed__choose__pivot__byN7sort__2S3015GUiiEE(_env, a, b);
}
function _M0FPB24fixed__choose__pivot__byN7sort__2S3035GdE(_env, a, b) {
  const swaps = _env._2;
  const cmp = _env._1;
  const arr = _env._0;
  if (cmp(arr.buf[arr.start + a | 0], arr.buf[arr.start + b | 0]) > 0) {
    _M0MPC15array12MutArrayView4swapGdE(arr, a, b);
    swaps.val = swaps.val + 1 | 0;
    return;
  } else {
    return;
  }
}
function _M0FPB24fixed__choose__pivot__byN7sort__3S3036GdE(_env, a, b, c) {
  _M0FPB24fixed__choose__pivot__byN7sort__2S3035GdE(_env, a, b);
  _M0FPB24fixed__choose__pivot__byN7sort__2S3035GdE(_env, b, c);
  _M0FPB24fixed__choose__pivot__byN7sort__2S3035GdE(_env, a, b);
}
function _M0FPB24fixed__choose__pivot__byGUiiEE(arr, cmp) {
  const len = arr.end - arr.start | 0;
  const swaps = new _M0TPB8MutLocalGiE(0);
  const b = Math.imul(len / 4 | 0, 2) | 0;
  if (len >= 8) {
    const a = Math.imul(len / 4 | 0, 1) | 0;
    const c = Math.imul(len / 4 | 0, 3) | 0;
    const _env = { _0: arr, _1: cmp, _2: swaps };
    if (len > 50) {
      _M0FPB24fixed__choose__pivot__byN7sort__3S3016GUiiEE(_env, a - 1 | 0, a, a + 1 | 0);
      _M0FPB24fixed__choose__pivot__byN7sort__3S3016GUiiEE(_env, b - 1 | 0, b, b + 1 | 0);
      _M0FPB24fixed__choose__pivot__byN7sort__3S3016GUiiEE(_env, c - 1 | 0, c, c + 1 | 0);
    }
    _M0FPB24fixed__choose__pivot__byN7sort__3S3016GUiiEE(_env, a, b, c);
  }
  if (swaps.val === 12) {
    _M0MPC15array12MutArrayView14rev__in__placeGUiiEE(arr);
    return { _0: (len - b | 0) - 1 | 0, _1: true };
  } else {
    return { _0: b, _1: swaps.val === 0 };
  }
}
function _M0FPB24fixed__choose__pivot__byGdE(arr, cmp) {
  const len = arr.end - arr.start | 0;
  const swaps = new _M0TPB8MutLocalGiE(0);
  const b = Math.imul(len / 4 | 0, 2) | 0;
  if (len >= 8) {
    const a = Math.imul(len / 4 | 0, 1) | 0;
    const c = Math.imul(len / 4 | 0, 3) | 0;
    const _env = { _0: arr, _1: cmp, _2: swaps };
    if (len > 50) {
      _M0FPB24fixed__choose__pivot__byN7sort__3S3036GdE(_env, a - 1 | 0, a, a + 1 | 0);
      _M0FPB24fixed__choose__pivot__byN7sort__3S3036GdE(_env, b - 1 | 0, b, b + 1 | 0);
      _M0FPB24fixed__choose__pivot__byN7sort__3S3036GdE(_env, c - 1 | 0, c, c + 1 | 0);
    }
    _M0FPB24fixed__choose__pivot__byN7sort__3S3036GdE(_env, a, b, c);
  }
  if (swaps.val === 12) {
    _M0MPC15array12MutArrayView14rev__in__placeGdE(arr);
    return { _0: (len - b | 0) - 1 | 0, _1: true };
  } else {
    return { _0: b, _1: swaps.val === 0 };
  }
}
function _M0FPB21fixed__sift__down__byGUiiEE(arr, index, cmp) {
  const len = arr.end - arr.start | 0;
  let _tmp = index;
  let _tmp$2 = (Math.imul(index, 2) | 0) + 1 | 0;
  while (true) {
    const index$2 = _tmp;
    const child = _tmp$2;
    if (child < len) {
      const child$2 = (child + 1 | 0) < len && cmp(arr.buf[arr.start + child | 0], arr.buf[arr.start + (child + 1 | 0) | 0]) < 0 ? child + 1 | 0 : child;
      if (cmp(arr.buf[arr.start + index$2 | 0], arr.buf[arr.start + child$2 | 0]) >= 0) {
        return undefined;
      }
      _M0MPC15array12MutArrayView4swapGUiiEE(arr, index$2, child$2);
      _tmp = child$2;
      _tmp$2 = (Math.imul(child$2, 2) | 0) + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB21fixed__sift__down__byGdE(arr, index, cmp) {
  const len = arr.end - arr.start | 0;
  let _tmp = index;
  let _tmp$2 = (Math.imul(index, 2) | 0) + 1 | 0;
  while (true) {
    const index$2 = _tmp;
    const child = _tmp$2;
    if (child < len) {
      const child$2 = (child + 1 | 0) < len && cmp(arr.buf[arr.start + child | 0], arr.buf[arr.start + (child + 1 | 0) | 0]) < 0 ? child + 1 | 0 : child;
      if (cmp(arr.buf[arr.start + index$2 | 0], arr.buf[arr.start + child$2 | 0]) >= 0) {
        return undefined;
      }
      _M0MPC15array12MutArrayView4swapGdE(arr, index$2, child$2);
      _tmp = child$2;
      _tmp$2 = (Math.imul(child$2, 2) | 0) + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB21fixed__heap__sort__byGUiiEE(arr, cmp) {
  const len = arr.end - arr.start | 0;
  const _bind = len / 2 | 0;
  let _tmp = _bind - 1 | 0;
  let _tmp$2 = _bind > 0;
  while (true) {
    const i = _tmp;
    const _more = _tmp$2;
    if (_more) {
      _M0FPB21fixed__sift__down__byGUiiEE(arr, i, cmp);
      _tmp = i - 1 | 0;
      _tmp$2 = i > 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$3 = len - 1 | 0;
  let _tmp$4 = len > 1;
  while (true) {
    const i = _tmp$3;
    const _more = _tmp$4;
    if (_more) {
      _M0MPC15array12MutArrayView4swapGUiiEE(arr, 0, i);
      _M0FPB21fixed__sift__down__byGUiiEE(_M0MPC15array12MutArrayView5sliceGUiiEE(arr, 0, i), 0, cmp);
      _tmp$3 = i - 1 | 0;
      _tmp$4 = i > 1;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB21fixed__heap__sort__byGdE(arr, cmp) {
  const len = arr.end - arr.start | 0;
  const _bind = len / 2 | 0;
  let _tmp = _bind - 1 | 0;
  let _tmp$2 = _bind > 0;
  while (true) {
    const i = _tmp;
    const _more = _tmp$2;
    if (_more) {
      _M0FPB21fixed__sift__down__byGdE(arr, i, cmp);
      _tmp = i - 1 | 0;
      _tmp$2 = i > 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$3 = len - 1 | 0;
  let _tmp$4 = len > 1;
  while (true) {
    const i = _tmp$3;
    const _more = _tmp$4;
    if (_more) {
      _M0MPC15array12MutArrayView4swapGdE(arr, 0, i);
      _M0FPB21fixed__sift__down__byGdE(_M0MPC15array12MutArrayView5sliceGdE(arr, 0, i), 0, cmp);
      _tmp$3 = i - 1 | 0;
      _tmp$4 = i > 1;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB20fixed__partition__byGUiiEE(arr, cmp, pivot_index) {
  _M0MPC15array12MutArrayView4swapGUiiEE(arr, pivot_index, (arr.end - arr.start | 0) - 1 | 0);
  const pivot = arr.buf[arr.start + ((arr.end - arr.start | 0) - 1 | 0) | 0];
  const _bind = (arr.end - arr.start | 0) - 1 | 0;
  let _tmp = 0;
  let _tmp$2 = 0;
  let _tmp$3 = true;
  while (true) {
    const j = _tmp;
    const i = _tmp$2;
    const partitioned = _tmp$3;
    if (j < _bind) {
      if (cmp(arr.buf[arr.start + j | 0], pivot) < 0) {
        if (i !== j) {
          _M0MPC15array12MutArrayView4swapGUiiEE(arr, i, j);
          _tmp = j + 1 | 0;
          _tmp$2 = i + 1 | 0;
          _tmp$3 = false;
          continue;
        } else {
          _tmp = j + 1 | 0;
          _tmp$2 = i + 1 | 0;
          continue;
        }
      } else {
        _tmp = j + 1 | 0;
        continue;
      }
    } else {
      _M0MPC15array12MutArrayView4swapGUiiEE(arr, i, (arr.end - arr.start | 0) - 1 | 0);
      return { _0: i, _1: partitioned };
    }
  }
}
function _M0FPB20fixed__partition__byGdE(arr, cmp, pivot_index) {
  _M0MPC15array12MutArrayView4swapGdE(arr, pivot_index, (arr.end - arr.start | 0) - 1 | 0);
  const pivot = arr.buf[arr.start + ((arr.end - arr.start | 0) - 1 | 0) | 0];
  const _bind = (arr.end - arr.start | 0) - 1 | 0;
  let _tmp = 0;
  let _tmp$2 = 0;
  let _tmp$3 = true;
  while (true) {
    const j = _tmp;
    const i = _tmp$2;
    const partitioned = _tmp$3;
    if (j < _bind) {
      if (cmp(arr.buf[arr.start + j | 0], pivot) < 0) {
        if (i !== j) {
          _M0MPC15array12MutArrayView4swapGdE(arr, i, j);
          _tmp = j + 1 | 0;
          _tmp$2 = i + 1 | 0;
          _tmp$3 = false;
          continue;
        } else {
          _tmp = j + 1 | 0;
          _tmp$2 = i + 1 | 0;
          continue;
        }
      } else {
        _tmp = j + 1 | 0;
        continue;
      }
    } else {
      _M0MPC15array12MutArrayView4swapGdE(arr, i, (arr.end - arr.start | 0) - 1 | 0);
      return { _0: i, _1: partitioned };
    }
  }
}
function _M0FPB28fixed__try__bubble__sort__byGUiiEE(arr, cmp) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp;
    const tries = _tmp$2;
    if (i < _bind) {
      let sorted;
      let _tmp$3 = i;
      let _tmp$4 = true;
      while (true) {
        const j = _tmp$3;
        const sorted$2 = _tmp$4;
        if (j > 0 && cmp(arr.buf[arr.start + (j - 1 | 0) | 0], arr.buf[arr.start + j | 0]) > 0) {
          _M0MPC15array12MutArrayView4swapGUiiEE(arr, j, j - 1 | 0);
          _tmp$3 = j - 1 | 0;
          _tmp$4 = false;
          continue;
        } else {
          sorted = sorted$2;
          break;
        }
      }
      if (!sorted) {
        const tries$2 = tries + 1 | 0;
        if (tries$2 > 8) {
          return false;
        }
        _tmp = i + 1 | 0;
        _tmp$2 = tries$2;
        continue;
      } else {
        _tmp = i + 1 | 0;
        continue;
      }
    } else {
      return true;
    }
  }
}
function _M0FPB28fixed__try__bubble__sort__byGdE(arr, cmp) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp;
    const tries = _tmp$2;
    if (i < _bind) {
      let sorted;
      let _tmp$3 = i;
      let _tmp$4 = true;
      while (true) {
        const j = _tmp$3;
        const sorted$2 = _tmp$4;
        if (j > 0 && cmp(arr.buf[arr.start + (j - 1 | 0) | 0], arr.buf[arr.start + j | 0]) > 0) {
          _M0MPC15array12MutArrayView4swapGdE(arr, j, j - 1 | 0);
          _tmp$3 = j - 1 | 0;
          _tmp$4 = false;
          continue;
        } else {
          sorted = sorted$2;
          break;
        }
      }
      if (!sorted) {
        const tries$2 = tries + 1 | 0;
        if (tries$2 > 8) {
          return false;
        }
        _tmp = i + 1 | 0;
        _tmp$2 = tries$2;
        continue;
      } else {
        _tmp = i + 1 | 0;
        continue;
      }
    } else {
      return true;
    }
  }
}
function _M0FPB22fixed__quick__sort__byGUiiEE(arr, cmp, pred, limit) {
  let _tmp = limit;
  let _tmp$2 = arr;
  let _tmp$3 = pred;
  let _tmp$4 = true;
  let _tmp$5 = true;
  while (true) {
    const limit$2 = _tmp;
    const arr$2 = _tmp$2;
    const pred$2 = _tmp$3;
    const was_partitioned = _tmp$4;
    const balanced = _tmp$5;
    const len = arr$2.end - arr$2.start | 0;
    if (len <= 16) {
      if (len >= 2) {
        _M0FPB23fixed__bubble__sort__byGUiiEE(arr$2, cmp);
      }
      return undefined;
    }
    if (limit$2 === 0) {
      _M0FPB21fixed__heap__sort__byGUiiEE(arr$2, cmp);
      return undefined;
    }
    const _bind = _M0FPB24fixed__choose__pivot__byGUiiEE(arr$2, cmp);
    const _pivot_index = _bind._0;
    const _likely_sorted = _bind._1;
    if (was_partitioned && (balanced && _likely_sorted)) {
      if (_M0FPB28fixed__try__bubble__sort__byGUiiEE(arr$2, cmp)) {
        return undefined;
      }
    }
    const _bind$2 = _M0FPB20fixed__partition__byGUiiEE(arr$2, cmp, _pivot_index);
    const _pivot = _bind$2._0;
    const _partitioned = _bind$2._1;
    const _p = len - _pivot | 0;
    const balanced$2 = (_pivot > _p ? _p : _pivot) >= (len / 8 | 0);
    const limit$3 = !balanced$2 ? limit$2 - 1 | 0 : limit$2;
    if (pred$2 === undefined) {
    } else {
      const _Some = pred$2;
      const _p$2 = _Some;
      if (cmp(_p$2, arr$2.buf[arr$2.start + _pivot | 0]) === 0) {
        let i;
        let _tmp$6 = _pivot;
        while (true) {
          const i$2 = _tmp$6;
          if (i$2 < len && cmp(_p$2, arr$2.buf[arr$2.start + i$2 | 0]) === 0) {
            _tmp$6 = i$2 + 1 | 0;
            continue;
          } else {
            i = i$2;
            break;
          }
        }
        _tmp = limit$3;
        _tmp$2 = _M0MPC15array12MutArrayView5sliceGUiiEE(arr$2, i, len);
        _tmp$4 = _partitioned;
        _tmp$5 = balanced$2;
        continue;
      }
    }
    const left = _M0MPC15array12MutArrayView5sliceGUiiEE(arr$2, 0, _pivot);
    const right = _M0MPC15array12MutArrayView5sliceGUiiEE(arr$2, _pivot + 1 | 0, len);
    if ((left.end - left.start | 0) < (right.end - right.start | 0)) {
      _M0FPB22fixed__quick__sort__byGUiiEE(left, cmp, pred$2, limit$3);
      _tmp = limit$3;
      _tmp$2 = right;
      _tmp$3 = arr$2.buf[arr$2.start + _pivot | 0];
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    } else {
      _M0FPB22fixed__quick__sort__byGUiiEE(right, cmp, arr$2.buf[arr$2.start + _pivot | 0], limit$3);
      _tmp = limit$3;
      _tmp$2 = left;
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    }
  }
}
function _M0FPB22fixed__quick__sort__byGdE(arr, cmp, pred, limit) {
  let _tmp = limit;
  let _tmp$2 = arr;
  let _tmp$3 = pred;
  let _tmp$4 = true;
  let _tmp$5 = true;
  while (true) {
    const limit$2 = _tmp;
    const arr$2 = _tmp$2;
    const pred$2 = _tmp$3;
    const was_partitioned = _tmp$4;
    const balanced = _tmp$5;
    const len = arr$2.end - arr$2.start | 0;
    if (len <= 16) {
      if (len >= 2) {
        _M0FPB23fixed__bubble__sort__byGdE(arr$2, cmp);
      }
      return undefined;
    }
    if (limit$2 === 0) {
      _M0FPB21fixed__heap__sort__byGdE(arr$2, cmp);
      return undefined;
    }
    const _bind = _M0FPB24fixed__choose__pivot__byGdE(arr$2, cmp);
    const _pivot_index = _bind._0;
    const _likely_sorted = _bind._1;
    if (was_partitioned && (balanced && _likely_sorted)) {
      if (_M0FPB28fixed__try__bubble__sort__byGdE(arr$2, cmp)) {
        return undefined;
      }
    }
    const _bind$2 = _M0FPB20fixed__partition__byGdE(arr$2, cmp, _pivot_index);
    const _pivot = _bind$2._0;
    const _partitioned = _bind$2._1;
    const _p = len - _pivot | 0;
    const balanced$2 = (_pivot > _p ? _p : _pivot) >= (len / 8 | 0);
    const limit$3 = !balanced$2 ? limit$2 - 1 | 0 : limit$2;
    if (pred$2.$tag === 1) {
      const _Some = pred$2;
      const _p$2 = _Some._0;
      if (cmp(_p$2, arr$2.buf[arr$2.start + _pivot | 0]) === 0) {
        let i;
        let _tmp$6 = _pivot;
        while (true) {
          const i$2 = _tmp$6;
          if (i$2 < len && cmp(_p$2, arr$2.buf[arr$2.start + i$2 | 0]) === 0) {
            _tmp$6 = i$2 + 1 | 0;
            continue;
          } else {
            i = i$2;
            break;
          }
        }
        _tmp = limit$3;
        _tmp$2 = _M0MPC15array12MutArrayView5sliceGdE(arr$2, i, len);
        _tmp$4 = _partitioned;
        _tmp$5 = balanced$2;
        continue;
      }
    }
    const left = _M0MPC15array12MutArrayView5sliceGdE(arr$2, 0, _pivot);
    const right = _M0MPC15array12MutArrayView5sliceGdE(arr$2, _pivot + 1 | 0, len);
    if ((left.end - left.start | 0) < (right.end - right.start | 0)) {
      _M0FPB22fixed__quick__sort__byGdE(left, cmp, pred$2, limit$3);
      _tmp = limit$3;
      _tmp$2 = right;
      _tmp$3 = new _M0DTPC16option6OptionGdE4Some(arr$2.buf[arr$2.start + _pivot | 0]);
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    } else {
      _M0FPB22fixed__quick__sort__byGdE(right, cmp, new _M0DTPC16option6OptionGdE4Some(arr$2.buf[arr$2.start + _pivot | 0]), limit$3);
      _tmp = limit$3;
      _tmp$2 = left;
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    }
  }
}
function _M0MPC15array12MutArrayView8sort__byGUiiEE(self, cmp) {
  _M0FPB22fixed__quick__sort__byGUiiEE(self, cmp, undefined, _M0FPB17fixed__get__limit(self.end - self.start | 0));
}
function _M0MPC15array12MutArrayView8sort__byGdE(self, cmp) {
  _M0FPB22fixed__quick__sort__byGdE(self, cmp, _M0DTPC16option6OptionGdE4None__, _M0FPB17fixed__get__limit(self.end - self.start | 0));
}
function _M0MPC15array5Array8sort__byGUiiEE(self, cmp) {
  const _bind = self.len;
  _M0MPC15array12MutArrayView8sort__byGUiiEE(new _M0TPB12MutArrayViewGUiiEE(self.buf, 0, _bind), cmp);
}
function _M0MPC15array5Array8sort__byGdE(self, cmp) {
  const _bind = self.len;
  _M0MPC15array12MutArrayView8sort__byGdE(new _M0TPB12MutArrayViewGdE(self.buf, 0, _bind), cmp);
}
function _M0MPC15array5Array17reserve__capacityGsE(self, capacity) {
  if (_M0MPC15array5Array8capacityGRP27ZSY22215gdsii16LayerDensityStatE(self) >= capacity) {
    return undefined;
  }
  _M0MPC15array5Array14resize__bufferGRP27ZSY22215gdsii16LayerDensityStatE(self, capacity);
}
function _M0MPC15array5Array6appendGsE(self, other) {
  const src = other.buf;
  const src_offset = other.start;
  const append_len = other.end - other.start | 0;
  const old_len = self.len;
  const new_len = old_len + append_len | 0;
  if (new_len >= old_len) {
    if (new_len > self.buf.length) {
      _M0MPC15array5Array7reallocGRP27ZSY22215gdsii16LayerDensityStatE(self, new_len);
    }
    self.len = new_len;
    _M0MPB18UninitializedArray12unsafe__blitGRP27ZSY22215gdsii16LayerDensityStatE(self.buf, old_len, src, src_offset, append_len);
    return;
  } else {
    $panic();
    return;
  }
}
function _M0MPC15array5Array3popGsE(self) {
  const len = self.len;
  if (len === 0) {
    return undefined;
  } else {
    const index = len - 1 | 0;
    const v = self.buf[index];
    self.len = index;
    return v;
  }
}
function _M0IPC15array5ArrayPB3Add3addGsE(self, other) {
  const len_self = self.len;
  const len_other = other.len;
  if (len_self === 0) {
    return _M0MPC15array5Array31unsafe__make__and__blit_2einnerGsE(other.buf, len_other, len_other, 0, 0);
  } else {
    const result = _M0MPC15array5Array31unsafe__make__and__blit_2einnerGsE(self.buf, len_self + len_other | 0, len_self, 0, 0);
    _M0MPB18UninitializedArray12unsafe__blitGRP27ZSY22215gdsii16LayerDensityStatE(result.buf, len_self, other.buf, 0, len_other);
    return result;
  }
}
function _M0MPC15array5Array5clearGyE(self) {
  if (0 <= self.len) {
    self.len = 0;
    return;
  } else {
    $panic();
    return;
  }
}
function _M0MPC15array5Array10push__iterGsE(self, iter) {
  const _bind = iter.size_hint;
  if (_bind === undefined) {
  } else {
    const _Some = _bind;
    const _n = _Some;
    _M0MPC15array5Array17reserve__capacityGsE(self, self.len + _n | 0);
  }
  while (true) {
    const _bind$2 = _M0MPB4Iter4nextGUsRPC14json4JsonEE(iter);
    if (_bind$2 === undefined) {
      return;
    } else {
      const _Some = _bind$2;
      const _x = _Some;
      _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(self, _x);
      continue;
    }
  }
}
function _M0MPC15array5Array4joinGRPC16string10StringViewE(self, separator) {
  return _M0MPC15array9ArrayView4joinGRPC16string10StringViewE(new _M0TPB9ArrayViewGRPC16string10StringViewE(self.buf, 0, self.len), separator);
}
function _M0MPC15array5Array4joinGsE(self, separator) {
  return _M0MPC15array9ArrayView4joinGsE(new _M0TPB9ArrayViewGsE(self.buf, 0, self.len), separator);
}
function _M0FPC15float35f2s__multiple__of__power__of__5__32(value, p) {
  let value$2 = value;
  let count = 0;
  while (true) {
    if (((value$2 >>> 0) % (5 >>> 0) | 0) === 0) {
      value$2 = (value$2 >>> 0) / (5 >>> 0) | 0;
      count = count + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return count >= p;
}
function _M0FPC15float19f2s__mul__shift__32(m, factor, shift) {
  const factor_lo = BigInt.asUintN(64, factor & 4294967295n);
  const factor_hi = BigInt.asUintN(64, BigInt.asUintN(64, factor) >> BigInt(32 & 63));
  const m$2 = BigInt.asUintN(64, BigInt(m >>> 0));
  const bits0 = BigInt.asUintN(64, m$2 * factor_lo);
  const bits1 = BigInt.asUintN(64, m$2 * factor_hi);
  const sum = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, bits0) >> BigInt(32 & 63)) + bits1);
  return Number(BigInt.asUintN(32, BigInt.asUintN(64, BigInt.asUintN(64, sum) >> BigInt(shift - 32 & 63)))) | 0;
}
function _M0FPC15float30f2s__mul__pow5__inv__div__pow2(m, q, j) {
  return _M0FPC15float19f2s__mul__shift__32(m, BigInt.asUintN(64, (q >>> 0 < _M0FPC15float25f2s__pow5__inv__split__hi.length ? _M0FPC15float25f2s__pow5__inv__split__hi[q] : $oob()) + 1n), j);
}
function _M0FPC15float25f2s__mul__pow5__div__pow2(m, i, j) {
  return _M0FPC15float19f2s__mul__shift__32(m, i >>> 0 < _M0FPC15float20f2s__pow5__split__hi.length ? _M0FPC15float20f2s__pow5__split__hi[i] : $oob(), j);
}
function _M0FPC15float3f2d(ieee_mantissa, ieee_exponent) {
  const e2 = ieee_exponent === 0 ? -151 : ((ieee_exponent - 127 | 0) - 23 | 0) - 2 | 0;
  const m2 = ieee_exponent === 0 ? ieee_mantissa : 8388608 | ieee_mantissa;
  const even = (m2 & 1) === 0;
  const mv = Math.imul(4, m2) | 0;
  const mp = ((Math.imul(4, m2) | 0) >>> 0) + (2 >>> 0) | 0;
  const mm_shift = ieee_mantissa !== 0 || ieee_exponent >>> 0 <= 1 >>> 0 ? 1 : 0;
  const mm = ((((Math.imul(4, m2) | 0) >>> 0) - (1 >>> 0) | 0) >>> 0) - (mm_shift >>> 0) | 0;
  let vr = 0;
  let vp = 0;
  let vm = 0;
  let e10 = 0;
  let vm_is_trailing_zeros = false;
  let vr_is_trailing_zeros = false;
  let last_removed_digit = 0;
  if (e2 >= 0) {
    const q = Math.imul(e2, 78913) >> 18;
    e10 = q;
    const k = (61 + ((Math.imul(q, 1217359) >> 19) + 1 | 0) | 0) - 1 | 0;
    const i = ((-e2 | 0) + q | 0) + k | 0;
    vr = _M0FPC15float30f2s__mul__pow5__inv__div__pow2(mv, q, i);
    vp = _M0FPC15float30f2s__mul__pow5__inv__div__pow2(mp, q, i);
    vm = _M0FPC15float30f2s__mul__pow5__inv__div__pow2(mm, q, i);
    if (q !== 0 && ((((vp >>> 0) - (1 >>> 0) | 0) >>> 0) / (10 >>> 0) | 0) >>> 0 <= ((vm >>> 0) / (10 >>> 0) | 0) >>> 0) {
      const _p = q - 1 | 0;
      const l = (61 + ((Math.imul(_p, 1217359) >> 19) + 1 | 0) | 0) - 1 | 0;
      last_removed_digit = (_M0FPC15float30f2s__mul__pow5__inv__div__pow2(mv, q - 1 | 0, (((-e2 | 0) + q | 0) - 1 | 0) + l | 0) >>> 0) % (10 >>> 0) | 0;
    }
    if (q <= 9) {
      if (((mv >>> 0) % (5 >>> 0) | 0) === 0) {
        vr_is_trailing_zeros = _M0FPC15float35f2s__multiple__of__power__of__5__32(mv, q);
      } else {
        if (even) {
          vm_is_trailing_zeros = _M0FPC15float35f2s__multiple__of__power__of__5__32(mm, q);
        } else {
          if (_M0FPC15float35f2s__multiple__of__power__of__5__32(mp, q)) {
            vp = (vp >>> 0) - (1 >>> 0) | 0;
          }
        }
      }
    }
  } else {
    const _p = -e2 | 0;
    const q = Math.imul(_p, 732923) >> 20;
    e10 = q + e2 | 0;
    const i = (-e2 | 0) - q | 0;
    const k = ((Math.imul(i, 1217359) >> 19) + 1 | 0) - 61 | 0;
    let j = q - k | 0;
    vr = _M0FPC15float25f2s__mul__pow5__div__pow2(mv, i, j);
    vp = _M0FPC15float25f2s__mul__pow5__div__pow2(mp, i, j);
    vm = _M0FPC15float25f2s__mul__pow5__div__pow2(mm, i, j);
    if (q !== 0 && ((((vp >>> 0) - (1 >>> 0) | 0) >>> 0) / (10 >>> 0) | 0) >>> 0 <= ((vm >>> 0) / (10 >>> 0) | 0) >>> 0) {
      const _tmp = q - 1 | 0;
      const _p$2 = i + 1 | 0;
      j = _tmp - (((Math.imul(_p$2, 1217359) >> 19) + 1 | 0) - 61 | 0) | 0;
      last_removed_digit = (_M0FPC15float25f2s__mul__pow5__div__pow2(mv, i + 1 | 0, j) >>> 0) % (10 >>> 0) | 0;
    }
    if (q <= 1) {
      vr_is_trailing_zeros = true;
      if (even) {
        vm_is_trailing_zeros = mm_shift === 1;
      } else {
        vp = (vp >>> 0) - (1 >>> 0) | 0;
      }
    } else {
      if (q < 31) {
        const _p$2 = q - 1 | 0;
        vr_is_trailing_zeros = (mv & ((1 << _p$2 >>> 0) - (1 >>> 0) | 0)) === 0;
      }
    }
  }
  let removed = 0;
  let output;
  if (vm_is_trailing_zeros || vr_is_trailing_zeros) {
    while (true) {
      if (((vp >>> 0) / (10 >>> 0) | 0) >>> 0 > ((vm >>> 0) / (10 >>> 0) | 0) >>> 0) {
        vm_is_trailing_zeros = vm_is_trailing_zeros && ((vm >>> 0) - ((Math.imul((vm >>> 0) / (10 >>> 0) | 0, 10) | 0) >>> 0) | 0) === 0;
        vr_is_trailing_zeros = vr_is_trailing_zeros && last_removed_digit === 0;
        last_removed_digit = (vr >>> 0) % (10 >>> 0) | 0;
        vr = (vr >>> 0) / (10 >>> 0) | 0;
        vp = (vp >>> 0) / (10 >>> 0) | 0;
        vm = (vm >>> 0) / (10 >>> 0) | 0;
        removed = removed + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (vm_is_trailing_zeros) {
      while (true) {
        if (((vm >>> 0) % (10 >>> 0) | 0) === 0) {
          vr_is_trailing_zeros = vr_is_trailing_zeros && last_removed_digit === 0;
          last_removed_digit = (vr >>> 0) % (10 >>> 0) | 0;
          vr = (vr >>> 0) / (10 >>> 0) | 0;
          vm = (vm >>> 0) / (10 >>> 0) | 0;
          removed = removed + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    }
    if (vr_is_trailing_zeros && (last_removed_digit === 5 && ((vr >>> 0) % (2 >>> 0) | 0) === 0)) {
      last_removed_digit = 4;
    }
    output = vr === vm && (!even || !vm_is_trailing_zeros) || last_removed_digit >>> 0 >= 5 >>> 0 ? (vr >>> 0) + (1 >>> 0) | 0 : vr;
  } else {
    while (true) {
      if (((vp >>> 0) / (10 >>> 0) | 0) >>> 0 > ((vm >>> 0) / (10 >>> 0) | 0) >>> 0) {
        last_removed_digit = (vr >>> 0) % (10 >>> 0) | 0;
        vr = (vr >>> 0) / (10 >>> 0) | 0;
        vp = (vp >>> 0) / (10 >>> 0) | 0;
        vm = (vm >>> 0) / (10 >>> 0) | 0;
        removed = removed + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    output = vr === vm || last_removed_digit >>> 0 >= 5 >>> 0 ? (vr >>> 0) + (1 >>> 0) | 0 : vr;
  }
  return new _M0TPC15float17FloatingDecimal32(output, e10 + removed | 0);
}
function _M0IPC15float5FloatPB4Show10to__string(self) {
  const bits = $i32_reinterpret_f32(self);
  const ieee_mantissa = bits & 8388607;
  const ieee_exponent = bits >>> 23 & 255;
  if (ieee_exponent === 255 || ieee_exponent === 0 && ieee_mantissa === 0) {
    return String(self);
  }
  const decimal = _M0FPC15float3f2d(ieee_mantissa, ieee_exponent);
  let mantissa = decimal.mantissa;
  let exponent = decimal.exponent;
  while (true) {
    if (((mantissa >>> 0) % (10 >>> 0) | 0) === 0) {
      mantissa = (mantissa >>> 0) / (10 >>> 0) | 0;
      exponent = exponent + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const digits = _M0MPC14uint4UInt18to__string_2einner(mantissa, 10);
  const length = digits.length;
  const exp = (exponent + length | 0) - 1 | 0;
  const builder = _M0MPB13StringBuilder21StringBuilder_2einner(16);
  if ((bits >>> 31 | 0) !== 0) {
    _M0IPB13StringBuilderPB6Logger11write__char(builder, 45);
  }
  if (!(exp >= -6 && exp < 21)) {
    _M0IPB13StringBuilderPB6Logger11write__view(builder, _M0MPC16string6String21clamped__view_2einner(digits, 0, _M0IPC15float5FloatPB4Show10to__stringN6constrS3370));
    if (length > 1) {
      const _p = ".";
      builder.val = `${builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(builder, _M0MPC16string6String21clamped__view_2einner(digits, 1, undefined));
    }
    const _p = "e";
    builder.val = `${builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGcE(builder, exp < 0 ? 45 : 43);
    _M0MPB13StringBuilder13write__objectGiE(builder, exp < 0 ? -exp | 0 : exp);
  } else {
    if (exp < 0) {
      const _p = "0.";
      builder.val = `${builder.val}${_p}`;
      const _bind = (-exp | 0) - 1 | 0;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind) {
          _M0IPB13StringBuilderPB6Logger11write__char(builder, 48);
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      builder.val = `${builder.val}${digits}`;
    } else {
      if ((exp + 1 | 0) >= length) {
        builder.val = `${builder.val}${digits}`;
        const _bind = (exp + 1 | 0) - length | 0;
        let _tmp = 0;
        while (true) {
          const _ = _tmp;
          if (_ < _bind) {
            _M0IPB13StringBuilderPB6Logger11write__char(builder, 48);
            _tmp = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      } else {
        _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(builder, _M0MPC16string6String21clamped__view_2einner(digits, 0, exp + 1 | 0));
        const _p = ".";
        builder.val = `${builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(builder, _M0MPC16string6String21clamped__view_2einner(digits, exp + 1 | 0, undefined));
      }
    }
  }
  return builder.val;
}
function _M0FPC16buffer24buffer__growth__capacity(current, len, required) {
  if (required < len) {
    $panic("Buffer capacity overflow");
  }
  const start = current > 8 ? current : 8;
  let _tmp = start;
  while (true) {
    const space = _tmp;
    if (space >= required) {
      return space;
    }
    const next = Math.imul(space, 2) | 0;
    if (next <= space) {
      return required;
    }
    _tmp = next;
    continue;
  }
}
function _M0MPC16buffer6Buffer4grow(self, required) {
  const new_capacity = _M0FPC16buffer24buffer__growth__capacity(self.data.length, self.len, required);
  const new_data = _M0MPC15array10FixedArray23make__and__blit_2einnerGyE(self.data, new_capacity, 0, self.len, 0, 0);
  self.data = new_data;
}
function _M0MPC16buffer6Buffer14Buffer_2einner(capacity) {
  if (capacity >= 0) {
    const data = $makebytes(capacity, 0);
    return new _M0TPC16buffer6Buffer(data, 0);
  } else {
    return $panic("capacity must be non-negative");
  }
}
function _M0MPC16buffer6Buffer17write__uint64__be(self, value) {
  if ((self.data.length - self.len | 0) < 8) {
    _M0MPC16buffer6Buffer4grow(self, self.len + 8 | 0);
  }
  const data = self.data;
  const offset = self.len;
  const _p = BigInt.asUintN(64, BigInt.asUintN(64, value) >> BigInt(56 & 63));
  data[offset] = (Number(BigInt.asIntN(32, _p)) | 0) & 255;
  const _tmp = offset + 1 | 0;
  const _p$2 = BigInt.asUintN(64, BigInt.asUintN(64, value) >> BigInt(48 & 63));
  data[_tmp] = (Number(BigInt.asIntN(32, _p$2)) | 0) & 255;
  const _tmp$2 = offset + 2 | 0;
  const _p$3 = BigInt.asUintN(64, BigInt.asUintN(64, value) >> BigInt(40 & 63));
  data[_tmp$2] = (Number(BigInt.asIntN(32, _p$3)) | 0) & 255;
  const _tmp$3 = offset + 3 | 0;
  const _p$4 = BigInt.asUintN(64, BigInt.asUintN(64, value) >> BigInt(32 & 63));
  data[_tmp$3] = (Number(BigInt.asIntN(32, _p$4)) | 0) & 255;
  const _tmp$4 = offset + 4 | 0;
  const _p$5 = BigInt.asUintN(64, BigInt.asUintN(64, value) >> BigInt(24 & 63));
  data[_tmp$4] = (Number(BigInt.asIntN(32, _p$5)) | 0) & 255;
  const _tmp$5 = offset + 5 | 0;
  const _p$6 = BigInt.asUintN(64, BigInt.asUintN(64, value) >> BigInt(16 & 63));
  data[_tmp$5] = (Number(BigInt.asIntN(32, _p$6)) | 0) & 255;
  const _tmp$6 = offset + 6 | 0;
  const _p$7 = BigInt.asUintN(64, BigInt.asUintN(64, value) >> BigInt(8 & 63));
  data[_tmp$6] = (Number(BigInt.asIntN(32, _p$7)) | 0) & 255;
  data[offset + 7 | 0] = (Number(BigInt.asIntN(32, value)) | 0) & 255;
  self.len = self.len + 8 | 0;
}
function _M0MPC16buffer6Buffer15write__uint__be(self, value) {
  if ((self.data.length - self.len | 0) < 4) {
    _M0MPC16buffer6Buffer4grow(self, self.len + 4 | 0);
  }
  const data = self.data;
  const offset = self.len;
  const _p = value >>> 24 | 0;
  data[offset] = _p & 255;
  const _tmp = offset + 1 | 0;
  const _p$2 = value >>> 16 | 0;
  data[_tmp] = _p$2 & 255;
  const _tmp$2 = offset + 2 | 0;
  const _p$3 = value >>> 8 | 0;
  data[_tmp$2] = _p$3 & 255;
  data[offset + 3 | 0] = value & 255;
  self.len = self.len + 4 | 0;
}
function _M0MPC16buffer6Buffer14write__int__be(self, value) {
  _M0MPC16buffer6Buffer15write__uint__be(self, value);
}
function _M0MPC16buffer6Buffer17write__uint16__be(self, value) {
  if ((self.data.length - self.len | 0) < 2) {
    _M0MPC16buffer6Buffer4grow(self, self.len + 2 | 0);
  }
  const data = self.data;
  const offset = self.len;
  data[offset] = value >> 8 & 255;
  data[offset + 1 | 0] = value & 255;
  self.len = self.len + 2 | 0;
}
function _M0MPC16buffer6Buffer11write__byte(self, value) {
  if (self.len >= self.data.length) {
    _M0MPC16buffer6Buffer4grow(self, self.len + 1 | 0);
  }
  self.data[self.len] = value;
  self.len = self.len + 1 | 0;
}
function _M0MPC16buffer6Buffer9to__bytes(self) {
  const _bind = self.data;
  const _bind$2 = self.len;
  const _bind$3 = _bind.length;
  const _bind$4 = 0 > _bind$3 ? _bind$3 : 0;
  const _bind$5 = _bind$2 < 0 ? 0 : _bind$2 > _bind$3 ? _bind$3 : _bind$2;
  return _M0MPC15bytes5Bytes11from__array(new _M0TPB9ArrayViewGyE(_bind, _bind$4, _bind$5 > _bind$4 ? _bind$5 : _bind$4));
}
function _M0FPC28internal7strconv10range__errGuE() {
  return new _M0DTPC16result6ResultGuRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv15range__err__str));
}
function _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE() {
  return new _M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGORPC28internal7strconv6NumberE() {
  return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGuE() {
  return new _M0DTPC16result6ResultGuRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGdE() {
  return new _M0DTPC16result6ResultGdRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(self, init, f) {
  let _tmp = self;
  let _tmp$2 = init;
  let _tmp$3 = 0;
  while (true) {
    const str = _tmp;
    const ret = _tmp$2;
    const len = _tmp$3;
    _L: {
      if ((str.end - str.start | 0) >= 1) {
        const _x = str.str.charCodeAt(str.start);
        if (_x >= 48 && _x <= 57) {
          const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
          _tmp = _x$2;
          _tmp$2 = f(_x - 48 | 0, ret);
          _tmp$3 = len + 1 | 0;
          continue;
        } else {
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            _tmp = _x$2;
            continue;
          } else {
            break _L;
          }
        }
      } else {
        break _L;
      }
    }
    return { _0: str, _1: ret, _2: len };
  }
}
function _M0FPC28internal7strconv13parse__digits(s, x) {
  return _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(s, x, (digit, acc) => BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(digit >>> 0))));
}
function _M0FPC28internal7strconv20try__parse__19digits(s, x) {
  let x$2 = x;
  let len = 0;
  let _tmp = s;
  while (true) {
    const s$2 = _tmp;
    let s$3;
    _L: {
      if ((s$2.end - s$2.start | 0) >= 1) {
        const _x = s$2.str.charCodeAt(s$2.start);
        if (_x >= 48 && _x <= 57) {
          const _x$2 = new _M0TPC16string10StringView(s$2.str, s$2.start + 1 | 0, s$2.end);
          if (BigInt.asUintN(64, x$2) < BigInt.asUintN(64, _M0FPC28internal7strconv17min__19digit__int)) {
            len = len + 1 | 0;
            x$2 = BigInt.asUintN(64, BigInt.asUintN(64, x$2 * 10n) + BigInt.asUintN(64, BigInt((_x - 48 | 0) >>> 0)));
            _tmp = _x$2;
            continue;
          } else {
            s$3 = s$2;
            break _L;
          }
        } else {
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(s$2.str, s$2.start + 1 | 0, s$2.end);
            _tmp = _x$2;
            continue;
          } else {
            s$3 = s$2;
            break _L;
          }
        }
      } else {
        s$3 = s$2;
        break _L;
      }
    }
    return { _0: s$3, _1: x$2, _2: len };
  }
}
function _M0FPC28internal7strconv17parse__scientific(s) {
  let s$2 = s;
  let neg_exp = false;
  let rest;
  let ch;
  _L: {
    _L$2: {
      const _bind = s$2;
      if ((_bind.end - _bind.start | 0) >= 1) {
        const _x = _bind.str.charCodeAt(_bind.start);
        switch (_x) {
          case 43: {
            const _x$2 = new _M0TPC16string10StringView(_bind.str, _bind.start + 1 | 0, _bind.end);
            rest = _x$2;
            ch = _x;
            break _L$2;
          }
          case 45: {
            const _x$3 = new _M0TPC16string10StringView(_bind.str, _bind.start + 1 | 0, _bind.end);
            rest = _x$3;
            ch = _x;
            break _L$2;
          }
        }
      }
      break _L;
    }
    neg_exp = ch === 45;
    s$2 = rest;
  }
  _L$2: {
    const _bind = s$2;
    if ((_bind.end - _bind.start | 0) >= 1) {
      const _x = _bind.str.charCodeAt(_bind.start);
      if (_x >= 48 && _x <= 57) {
        const _bind$2 = _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(s$2, _M0FPC28internal7strconv17parse__scientificN8exp__numS3523, (digit, exp_num) => BigInt.asIntN(64, exp_num) < BigInt.asIntN(64, 65536n) ? BigInt.asUintN(64, BigInt.asUintN(64, 10n * exp_num) + BigInt.asUintN(64, BigInt(digit))) : exp_num);
        const _s = _bind$2._0;
        const _exp_num = _bind$2._1;
        return neg_exp ? { _0: _s, _1: BigInt.asUintN(64, -_exp_num) } : { _0: _s, _1: _exp_num };
      } else {
        break _L$2;
      }
    } else {
      break _L$2;
    }
  }
  return undefined;
}
function _M0FPC28internal7strconv13parse__number(s) {
  let s$2;
  let negative;
  _L: {
    let rest;
    _L$2: {
      if ((s.end - s.start | 0) >= 1) {
        const _x = s.str.charCodeAt(s.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(s.str, s.start + 1 | 0, s.end);
            s$2 = _x$2;
            negative = true;
            break _L;
          }
          case 43: {
            const _x$3 = new _M0TPC16string10StringView(s.str, s.start + 1 | 0, s.end);
            rest = _x$3;
            break _L$2;
          }
          default: {
            rest = s;
            break _L$2;
          }
        }
      } else {
        rest = s;
        break _L$2;
      }
    }
    s$2 = rest;
    negative = false;
    break _L;
  }
  if ((s$2.end - s$2.start | 0) === 0) {
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
  }
  const _bind = _M0FPC28internal7strconv13parse__digits(s$2, 0n);
  const _s = _bind._0;
  const _mantissa = _bind._1;
  const _consumed = _bind._2;
  let mantissa = _mantissa;
  let s$3 = _s;
  let n_digits = _consumed;
  let n_after_dot = 0;
  let exponent = 0n;
  const _bind$2 = s$3;
  if ((_bind$2.end - _bind$2.start | 0) >= 1) {
    const _x = _bind$2.str.charCodeAt(_bind$2.start);
    if (_x === 46) {
      const _x$2 = new _M0TPC16string10StringView(_bind$2.str, _bind$2.start + 1 | 0, _bind$2.end);
      s$3 = _x$2;
      const _bind$3 = _M0FPC28internal7strconv13parse__digits(s$3, mantissa);
      const _new_s = _bind$3._0;
      const _new_mantissa = _bind$3._1;
      const _consumed_digit = _bind$3._2;
      s$3 = _new_s;
      mantissa = _new_mantissa;
      n_after_dot = _consumed_digit;
      exponent = BigInt.asUintN(64, -BigInt.asUintN(64, BigInt(n_after_dot)));
    }
  }
  n_digits = n_digits + n_after_dot | 0;
  if (n_digits === 0) {
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
  }
  let exp_number = 0n;
  let rest;
  _L$2: {
    _L$3: {
      const _bind$3 = s$3;
      if ((_bind$3.end - _bind$3.start | 0) >= 1) {
        const _x = _bind$3.str.charCodeAt(_bind$3.start);
        switch (_x) {
          case 101: {
            const _x$2 = new _M0TPC16string10StringView(_bind$3.str, _bind$3.start + 1 | 0, _bind$3.end);
            rest = _x$2;
            break _L$3;
          }
          case 69: {
            const _x$3 = new _M0TPC16string10StringView(_bind$3.str, _bind$3.start + 1 | 0, _bind$3.end);
            rest = _x$3;
            break _L$3;
          }
        }
      }
      break _L$2;
    }
    const _bind$3 = _M0FPC28internal7strconv17parse__scientific(rest);
    let _bind$4;
    if (_bind$3 === undefined) {
      return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
    } else {
      const _Some = _bind$3;
      _bind$4 = _Some;
    }
    const _new_s = _bind$4._0;
    const _exp_number_val = _bind$4._1;
    s$3 = _new_s;
    exp_number = _exp_number_val;
    exponent = BigInt.asUintN(64, exponent + exp_number);
  }
  const _bind$3 = s$3;
  if ((_bind$3.end - _bind$3.start | 0) === 0) {
    if (n_digits <= 19) {
      return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(new _M0TPC28internal7strconv6Number(exponent, mantissa, negative, false));
    }
    n_digits = n_digits - 19 | 0;
    let many_digits = false;
    let _tmp = s.str;
    let _tmp$2 = s.start;
    let _tmp$3 = s.end;
    _L$3: while (true) {
      const s_str = _tmp;
      const s_start = _tmp$2;
      const s_end = _tmp$3;
      _L$4: {
        let rest$2;
        let ch;
        _L$5: {
          if ((s_end - s_start | 0) >= 1) {
            const _x = s_str.charCodeAt(s_start);
            switch (_x) {
              case 48: {
                const _x$2 = new _M0TPC16string10StringView(s_str, s_start + 1 | 0, s_end);
                rest$2 = _x$2;
                ch = _x;
                break _L$5;
              }
              case 46: {
                const _x$3 = new _M0TPC16string10StringView(s_str, s_start + 1 | 0, s_end);
                rest$2 = _x$3;
                ch = _x;
                break _L$5;
              }
              default: {
                break _L$4;
              }
            }
          } else {
            break _L$4;
          }
        }
        n_digits = n_digits - ((ch - 46 | 0) / 2 | 0) | 0;
        _tmp = rest$2.str;
        _tmp$2 = rest$2.start;
        _tmp$3 = rest$2.end;
        continue;
      }
      break;
    }
    if (n_digits > 0) {
      many_digits = true;
      mantissa = 0n;
      const _bind$4 = _M0FPC28internal7strconv20try__parse__19digits(s, mantissa);
      const _s$2 = _bind$4._0;
      const _new_mantissa = _bind$4._1;
      const _consumed_digit = _bind$4._2;
      mantissa = _new_mantissa;
      let _tmp$4;
      if (BigInt.asUintN(64, mantissa) >= BigInt.asUintN(64, _M0FPC28internal7strconv17min__19digit__int)) {
        _tmp$4 = _consumed_digit;
      } else {
        if (_M0MPC16string6String24char__length__ge_2einner(_s$2.str, 1, _s$2.start, _s$2.end)) {
          const _tmp$5 = _s$2.str;
          const _bind$5 = _M0MPC16string6String29offset__of__nth__char_2einner(_s$2.str, 1, _s$2.start, _s$2.end);
          let _tmp$6;
          if (_bind$5 === undefined) {
            _tmp$6 = _s$2.end;
          } else {
            const _Some = _bind$5;
            _tmp$6 = _Some;
          }
          const _x = new _M0TPC16string10StringView(_tmp$5, _tmp$6, _s$2.end);
          const _bind$6 = _M0FPC28internal7strconv20try__parse__19digits(_x, mantissa);
          const _new_mantissa$2 = _bind$6._1;
          const _consumed_digit$2 = _bind$6._2;
          mantissa = _new_mantissa$2;
          _tmp$4 = _consumed_digit$2;
        } else {
          return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
        }
      }
      exponent = BigInt.asUintN(64, BigInt(_tmp$4));
      exponent = BigInt.asUintN(64, exponent + exp_number);
    }
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(new _M0TPC28internal7strconv6Number(exponent, mantissa, negative, many_digits));
  } else {
    return _M0FPC28internal7strconv11syntax__errGORPC28internal7strconv6NumberE();
  }
}
function _M0FPC28internal7strconv15parse__inf__nan(rest) {
  let pos;
  let rest$2;
  _L: {
    let rest$3;
    _L$2: {
      if ((rest.end - rest.start | 0) >= 1) {
        const _x = rest.str.charCodeAt(rest.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(rest.str, rest.start + 1 | 0, rest.end);
            pos = false;
            rest$2 = _x$2;
            break _L;
          }
          case 43: {
            const _x$3 = new _M0TPC16string10StringView(rest.str, rest.start + 1 | 0, rest.end);
            rest$3 = _x$3;
            break _L$2;
          }
          default: {
            rest$3 = rest;
            break _L$2;
          }
        }
      } else {
        rest$3 = rest;
        break _L$2;
      }
    }
    pos = true;
    rest$2 = rest$3;
    break _L;
  }
  let _cursor_305 = 0;
  const _input_end_307 = rest$2.end - rest$2.start | 0;
  let _accept_state_308 = -1;
  let _match_end_309 = -1;
  let _labelled_block_result;
  _L$2: {
    let _labelled_block_result$2;
    _L$3: {
      if ((_cursor_305 + 2 | 0) < _input_end_307) {
        let _labelled_block_result$3;
        _L$4: {
          let _labelled_block_result$4;
          _L$5: {
            const _next_char_330 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
            _cursor_305 = _cursor_305 + 1 | 0;
            if (_next_char_330 < 79) {
              if (_next_char_330 < 74) {
                if (_next_char_330 < 73) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$3 = undefined;
                  break _L$4;
                }
              } else {
                if (_next_char_330 > 77) {
                  _labelled_block_result$4 = undefined;
                  break _L$5;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            } else {
              if (_next_char_330 > 104) {
                if (_next_char_330 < 110) {
                  if (_next_char_330 < 106) {
                    _labelled_block_result$3 = undefined;
                    break _L$4;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  if (_next_char_330 > 110) {
                    _labelled_block_result = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  }
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          let _labelled_block_result$5;
          _L$6: {
            const _next_char_328 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
            _cursor_305 = _cursor_305 + 1 | 0;
            if (_next_char_328 < 66) {
              if (_next_char_328 < 65) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$5 = undefined;
                break _L$6;
              }
            } else {
              if (_next_char_328 > 96) {
                if (_next_char_328 < 98) {
                  _labelled_block_result$5 = undefined;
                  break _L$6;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          let _labelled_block_result$6;
          _L$7: {
            const _next_char_326 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
            _cursor_305 = _cursor_305 + 1 | 0;
            if (_next_char_326 < 79) {
              if (_next_char_326 < 78) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$6 = undefined;
                break _L$7;
              }
            } else {
              if (_next_char_326 > 109) {
                if (_next_char_326 < 111) {
                  _labelled_block_result$6 = undefined;
                  break _L$7;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          if (_cursor_305 < _input_end_307) {
            _labelled_block_result = undefined;
            break _L$2;
          } else {
            _accept_state_308 = 0;
            _match_end_309 = _cursor_305;
            _labelled_block_result = undefined;
            break _L$2;
          }
        }
        let _labelled_block_result$4;
        _L$5: {
          const _next_char_324 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
          _cursor_305 = _cursor_305 + 1 | 0;
          if (_next_char_324 < 79) {
            if (_next_char_324 < 78) {
              _labelled_block_result = undefined;
              break _L$2;
            } else {
              _labelled_block_result$4 = undefined;
              break _L$5;
            }
          } else {
            if (_next_char_324 > 109) {
              if (_next_char_324 < 111) {
                _labelled_block_result$4 = undefined;
                break _L$5;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            } else {
              _labelled_block_result = undefined;
              break _L$2;
            }
          }
        }
        let _labelled_block_result$5;
        _L$6: {
          const _next_char_322 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
          _cursor_305 = _cursor_305 + 1 | 0;
          if (_next_char_322 < 71) {
            if (_next_char_322 < 70) {
              _labelled_block_result = undefined;
              break _L$2;
            } else {
              _labelled_block_result$5 = undefined;
              break _L$6;
            }
          } else {
            if (_next_char_322 > 101) {
              if (_next_char_322 < 103) {
                _labelled_block_result$5 = undefined;
                break _L$6;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            } else {
              _labelled_block_result = undefined;
              break _L$2;
            }
          }
        }
        if (_cursor_305 < _input_end_307) {
          let _labelled_block_result$6;
          _L$7: {
            const _next_char_320 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
            _cursor_305 = _cursor_305 + 1 | 0;
            if (_next_char_320 < 74) {
              if (_next_char_320 < 73) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$6 = undefined;
                break _L$7;
              }
            } else {
              if (_next_char_320 > 104) {
                if (_next_char_320 < 106) {
                  _labelled_block_result$6 = undefined;
                  break _L$7;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          if ((_cursor_305 + 3 | 0) < _input_end_307) {
            let _labelled_block_result$7;
            _L$8: {
              const _next_char_318 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
              _cursor_305 = _cursor_305 + 1 | 0;
              if (_next_char_318 < 79) {
                if (_next_char_318 < 78) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$7 = undefined;
                  break _L$8;
                }
              } else {
                if (_next_char_318 > 109) {
                  if (_next_char_318 < 111) {
                    _labelled_block_result$7 = undefined;
                    break _L$8;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            let _labelled_block_result$8;
            _L$9: {
              const _next_char_316 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
              _cursor_305 = _cursor_305 + 1 | 0;
              if (_next_char_316 < 74) {
                if (_next_char_316 < 73) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$8 = undefined;
                  break _L$9;
                }
              } else {
                if (_next_char_316 > 104) {
                  if (_next_char_316 < 106) {
                    _labelled_block_result$8 = undefined;
                    break _L$9;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            let _labelled_block_result$9;
            _L$10: {
              const _next_char_314 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
              _cursor_305 = _cursor_305 + 1 | 0;
              if (_next_char_314 < 85) {
                if (_next_char_314 < 84) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$9 = undefined;
                  break _L$10;
                }
              } else {
                if (_next_char_314 > 115) {
                  if (_next_char_314 < 117) {
                    _labelled_block_result$9 = undefined;
                    break _L$10;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            let _labelled_block_result$10;
            _L$11: {
              const _next_char_312 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
              _cursor_305 = _cursor_305 + 1 | 0;
              if (_next_char_312 < 90) {
                if (_next_char_312 < 89) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$10 = undefined;
                  break _L$11;
                }
              } else {
                if (_next_char_312 > 120) {
                  if (_next_char_312 < 122) {
                    _labelled_block_result$10 = undefined;
                    break _L$11;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            if (_cursor_305 < _input_end_307) {
              _labelled_block_result = undefined;
              break _L$2;
            } else {
              _labelled_block_result$2 = undefined;
              break _L$3;
            }
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        } else {
          _labelled_block_result$2 = undefined;
          break _L$3;
        }
      } else {
        _labelled_block_result = undefined;
        break _L$2;
      }
    }
    _accept_state_308 = 1;
    _match_end_309 = _cursor_305;
    _labelled_block_result = undefined;
    break _L$2;
  }
  const _bind = _accept_state_308;
  switch (_bind) {
    case 0: {
      return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double14not__a__number);
    }
    case 1: {
      return pos ? new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double8infinity) : new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double13neg__infinity);
    }
    default: {
      return _M0FPC28internal7strconv11syntax__errGdE();
    }
  }
}
function _M0FPC28internal7strconv12checked__mul(a, b) {
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 0n) || BigInt.asUintN(64, b) === BigInt.asUintN(64, 0n)) {
    return _M0FPC28internal7strconv12checked__mulN6constrS3651;
  }
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 1n)) {
    return b;
  }
  if (BigInt.asUintN(64, b) === BigInt.asUintN(64, 1n)) {
    return a;
  }
  if ($i64_clz(b) === 0 || $i64_clz(a) === 0) {
    return undefined;
  }
  if (b === 0n) {
    $panic();
  }
  const quotient = BigInt.asUintN(64, BigInt.asUintN(64, 18446744073709551615n) / BigInt.asUintN(64, b));
  if (BigInt.asUintN(64, a) > BigInt.asUintN(64, quotient)) {
    return undefined;
  }
  return BigInt.asUintN(64, a * b);
}
function _M0FPC28internal7strconv17check__underscore(str) {
  if (_M0MPC16string10StringView20contains__code__unit(str, 95)) {
    let rest;
    if ((str.end - str.start | 0) >= 1) {
      const _x = str.str.charCodeAt(str.start);
      switch (_x) {
        case 43: {
          const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
          rest = _x$2;
          break;
        }
        case 45: {
          const _x$3 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
          rest = _x$3;
          break;
        }
        default: {
          rest = str;
        }
      }
    } else {
      rest = str;
    }
    let rest$2;
    let allow_underscore;
    let hex;
    _L: {
      let _cursor_223 = 0;
      const _input_end_225 = rest.end - rest.start | 0;
      let _accept_state_226 = -1;
      let _match_end_227 = -1;
      let _labelled_block_result;
      _L$2: {
        if ((_cursor_223 + 1 | 0) < _input_end_225) {
          if (rest.str.charCodeAt(rest.start + _cursor_223 | 0) === 48) {
            _cursor_223 = _cursor_223 + 1 | 0;
            let _labelled_block_result$2;
            _L$3: {
              let _labelled_block_result$3;
              _L$4: {
                let _labelled_block_result$4;
                _L$5: {
                  const _next_char_229 = rest.str.charCodeAt(rest.start + _cursor_223 | 0);
                  _cursor_223 = _cursor_223 + 1 | 0;
                  if (_next_char_229 < 89) {
                    if (_next_char_229 < 79) {
                      if (_next_char_229 === 66) {
                        _labelled_block_result$2 = undefined;
                        break _L$3;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    } else {
                      if (_next_char_229 > 79) {
                        if (_next_char_229 < 88) {
                          _labelled_block_result = undefined;
                          break _L$2;
                        } else {
                          _labelled_block_result$4 = undefined;
                          break _L$5;
                        }
                      } else {
                        _labelled_block_result$3 = undefined;
                        break _L$4;
                      }
                    }
                  } else {
                    if (_next_char_229 > 97) {
                      if (_next_char_229 < 112) {
                        if (_next_char_229 < 99) {
                          _labelled_block_result$2 = undefined;
                          break _L$3;
                        } else {
                          if (_next_char_229 > 110) {
                            _labelled_block_result$3 = undefined;
                            break _L$4;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        }
                      } else {
                        if (_next_char_229 > 119) {
                          if (_next_char_229 < 121) {
                            _labelled_block_result$4 = undefined;
                            break _L$5;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  }
                }
                _accept_state_226 = 2;
                _match_end_227 = _cursor_223;
                _labelled_block_result = undefined;
                break _L$2;
              }
              _accept_state_226 = 1;
              _match_end_227 = _cursor_223;
              _labelled_block_result = undefined;
              break _L$2;
            }
            _accept_state_226 = 0;
            _match_end_227 = _cursor_223;
            _labelled_block_result = undefined;
            break _L$2;
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        } else {
          _labelled_block_result = undefined;
          break _L$2;
        }
      }
      const _bind = _accept_state_226;
      switch (_bind) {
        case 2: {
          const rest$3 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_227, _input_end_225);
          rest$2 = rest$3;
          allow_underscore = true;
          hex = true;
          break _L;
        }
        case 1: {
          const rest$4 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_227, _input_end_225);
          rest$2 = rest$4;
          allow_underscore = true;
          hex = false;
          break _L;
        }
        case 0: {
          const rest$5 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_227, _input_end_225);
          rest$2 = rest$5;
          allow_underscore = true;
          hex = false;
          break _L;
        }
        default: {
          rest$2 = rest;
          allow_underscore = false;
          hex = false;
          break _L;
        }
      }
    }
    let _tmp = rest$2.str;
    let _tmp$2 = rest$2.start;
    let _tmp$3 = rest$2.end;
    let _tmp$4 = allow_underscore;
    let _tmp$5 = false;
    while (true) {
      const rest_str = _tmp;
      const rest_start = _tmp$2;
      const rest_end = _tmp$3;
      const allow_underscore$2 = _tmp$4;
      const follow_underscore = _tmp$5;
      let rest$3;
      _L$2: {
        _L$3: {
          let rest$4;
          _L$4: {
            _L$5: {
              let rest$5;
              _L$6: {
                let rest$6;
                _L$7: {
                  if ((rest_end - rest_start | 0) === 0) {
                    return true;
                  } else {
                    if ((rest_end - rest_start | 0) === 1) {
                      const _x = rest_str.charCodeAt(rest_start);
                      if (_x === 95) {
                        return false;
                      } else {
                        if (_x >= 48 && _x <= 57) {
                          const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                          rest$6 = _x$2;
                          break _L$7;
                        } else {
                          if (_x >= 97 && _x <= 102) {
                            const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                            if (hex) {
                              rest$5 = _x$2;
                              break _L$6;
                            } else {
                              if (_x === 101) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (follow_underscore === true) {
                                  break _L$3;
                                } else {
                                  rest$3 = _x$2;
                                  break _L$2;
                                }
                              }
                            }
                          } else {
                            if (_x >= 65 && _x <= 70) {
                              const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                              if (hex) {
                                rest$5 = _x$2;
                                break _L$6;
                              } else {
                                if (_x === 69) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (follow_underscore === true) {
                                    break _L$3;
                                  } else {
                                    rest$3 = _x$2;
                                    break _L$2;
                                  }
                                }
                              }
                            } else {
                              if (_x === 46) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (_x === 43) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (_x === 45) {
                                    if (follow_underscore === true) {
                                      break _L$5;
                                    } else {
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                      rest$4 = _x$2;
                                      break _L$4;
                                    }
                                  } else {
                                    if (follow_underscore === true) {
                                      break _L$3;
                                    } else {
                                      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(rest_str, 1, rest_start, rest_end);
                                      let _tmp$6;
                                      if (_bind === undefined) {
                                        _tmp$6 = rest_end;
                                      } else {
                                        const _Some = _bind;
                                        _tmp$6 = _Some;
                                      }
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, _tmp$6, rest_end);
                                      rest$3 = _x$2;
                                      break _L$2;
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    } else {
                      const _x = rest_str.charCodeAt(rest_start);
                      if (_x === 95) {
                        if (allow_underscore$2 === false) {
                          return false;
                        } else {
                          const _bind = rest_start + 1 | 0;
                          _tmp$2 = _bind;
                          _tmp$4 = false;
                          _tmp$5 = true;
                          continue;
                        }
                      } else {
                        if (_x >= 48 && _x <= 57) {
                          const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                          rest$6 = _x$2;
                          break _L$7;
                        } else {
                          if (_x >= 97 && _x <= 102) {
                            const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                            if (hex) {
                              rest$5 = _x$2;
                              break _L$6;
                            } else {
                              if (_x === 101) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (follow_underscore === true) {
                                  break _L$3;
                                } else {
                                  rest$3 = _x$2;
                                  break _L$2;
                                }
                              }
                            }
                          } else {
                            if (_x >= 65 && _x <= 70) {
                              const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                              if (hex) {
                                rest$5 = _x$2;
                                break _L$6;
                              } else {
                                if (_x === 69) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (follow_underscore === true) {
                                    break _L$3;
                                  } else {
                                    rest$3 = _x$2;
                                    break _L$2;
                                  }
                                }
                              }
                            } else {
                              if (_x === 46) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (_x === 43) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (_x === 45) {
                                    if (follow_underscore === true) {
                                      break _L$5;
                                    } else {
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                      rest$4 = _x$2;
                                      break _L$4;
                                    }
                                  } else {
                                    if (follow_underscore === true) {
                                      break _L$3;
                                    } else {
                                      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(rest_str, 1, rest_start, rest_end);
                                      let _tmp$6;
                                      if (_bind === undefined) {
                                        _tmp$6 = rest_end;
                                      } else {
                                        const _Some = _bind;
                                        _tmp$6 = _Some;
                                      }
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, _tmp$6, rest_end);
                                      rest$3 = _x$2;
                                      break _L$2;
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
                _tmp = rest$6.str;
                _tmp$2 = rest$6.start;
                _tmp$3 = rest$6.end;
                _tmp$4 = true;
                _tmp$5 = false;
                continue;
              }
              _tmp = rest$5.str;
              _tmp$2 = rest$5.start;
              _tmp$3 = rest$5.end;
              _tmp$4 = true;
              _tmp$5 = false;
              continue;
            }
            return false;
          }
          _tmp = rest$4.str;
          _tmp$2 = rest$4.start;
          _tmp$3 = rest$4.end;
          _tmp$4 = false;
          _tmp$5 = false;
          continue;
        }
        return false;
      }
      _tmp = rest$3.str;
      _tmp$2 = rest$3.start;
      _tmp$3 = rest$3.end;
      _tmp$4 = false;
      _tmp$5 = false;
      continue;
    }
  } else {
    return true;
  }
}
function _M0FPC28internal7strconv14eisel__umul128(a, b) {
  const a_lo = BigInt.asUintN(64, a & 4294967295n);
  const a_hi = BigInt.asUintN(64, BigInt.asUintN(64, a) >> BigInt(32 & 63));
  const b_lo = BigInt.asUintN(64, b & 4294967295n);
  const b_hi = BigInt.asUintN(64, BigInt.asUintN(64, b) >> BigInt(32 & 63));
  const x = BigInt.asUintN(64, a_lo * b_lo);
  const y = BigInt.asUintN(64, BigInt.asUintN(64, a_hi * b_lo) + BigInt.asUintN(64, BigInt.asUintN(64, x) >> BigInt(32 & 63)));
  const z = BigInt.asUintN(64, BigInt.asUintN(64, a_lo * b_hi) + BigInt.asUintN(64, y & 4294967295n));
  const hi = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, a_hi * b_hi) + BigInt.asUintN(64, BigInt.asUintN(64, y) >> BigInt(32 & 63))) + BigInt.asUintN(64, BigInt.asUintN(64, z) >> BigInt(32 & 63)));
  return new _M0TPC28internal7strconv12EiselProduct(BigInt.asUintN(64, a * b), hi);
}
function _M0FPC28internal7strconv20try__eisel__lemire64(mantissa, exponent, negative) {
  if (BigInt.asUintN(64, mantissa) === BigInt.asUintN(64, 0n)) {
    return negative ? $i64_reinterpret_f64(9223372036854775808n) : 0;
  }
  if (BigInt.asIntN(64, exponent) < BigInt.asIntN(64, 18446744073709551268n) || BigInt.asIntN(64, exponent) > BigInt.asIntN(64, 347n)) {
    return _M0FPC16double14not__a__number;
  }
  const exponent$2 = Number(BigInt.asIntN(32, exponent)) | 0;
  const table_index = Math.imul(exponent$2 - -348 | 0, 2) | 0;
  const pow_hi = table_index >>> 0 < _M0FPC28internal7strconv27eisel__lemire__pow10__table.length ? _M0FPC28internal7strconv27eisel__lemire__pow10__table[table_index] : $oob();
  const _p = table_index + 1 | 0;
  const pow_lo = _p >>> 0 < _M0FPC28internal7strconv27eisel__lemire__pow10__table.length ? _M0FPC28internal7strconv27eisel__lemire__pow10__table[_p] : $oob();
  const pow_exp2 = 1 + (Math.imul(exponent$2, 108853) >> 15) | 0;
  const leading_zeros = $i64_clz(mantissa);
  const normalized = BigInt.asUintN(64, mantissa << BigInt(leading_zeros & 63));
  let result_exp2 = ((pow_exp2 + 63 | 0) + 1023 | 0) - leading_zeros | 0;
  const product = _M0FPC28internal7strconv14eisel__umul128(normalized, pow_hi);
  let product_hi = product.hi;
  let product_lo = product.lo;
  if (BigInt.asUintN(64, BigInt.asUintN(64, product_hi & 511n)) === BigInt.asUintN(64, 511n) && BigInt.asUintN(64, BigInt.asUintN(64, product_lo + normalized)) < BigInt.asUintN(64, normalized)) {
    const wider = _M0FPC28internal7strconv14eisel__umul128(normalized, pow_lo);
    let merged_hi = product_hi;
    const merged_lo = BigInt.asUintN(64, product_lo + wider.hi);
    if (BigInt.asUintN(64, merged_lo) < BigInt.asUintN(64, product_lo)) {
      merged_hi = BigInt.asUintN(64, merged_hi + 1n);
    }
    if (BigInt.asUintN(64, BigInt.asUintN(64, merged_hi & 511n)) === BigInt.asUintN(64, 511n) && (BigInt.asUintN(64, BigInt.asUintN(64, merged_lo + 1n)) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, BigInt.asUintN(64, wider.lo + normalized)) < BigInt.asUintN(64, normalized))) {
      return _M0FPC16double14not__a__number;
    }
    product_hi = merged_hi;
    product_lo = merged_lo;
  }
  const top_bit = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, product_hi) >> BigInt(63 & 63)))) | 0;
  let result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, product_hi) >> BigInt(top_bit + 9 & 63));
  result_exp2 = result_exp2 - (1 - top_bit | 0) | 0;
  if (BigInt.asUintN(64, product_lo) === BigInt.asUintN(64, 0n) && (BigInt.asUintN(64, BigInt.asUintN(64, product_hi & 511n)) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa & 3n)) === BigInt.asUintN(64, 1n))) {
    return _M0FPC16double14not__a__number;
  }
  result_mantissa = BigInt.asUintN(64, result_mantissa + BigInt.asUintN(64, result_mantissa & 1n));
  result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(1 & 63));
  if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(53 & 63))) > BigInt.asUintN(64, 0n)) {
    result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(1 & 63));
    result_exp2 = result_exp2 + 1 | 0;
  }
  if (result_exp2 <= 0 || result_exp2 >= 2047) {
    return _M0FPC16double14not__a__number;
  }
  const exponent_bits = BigInt.asUintN(64, BigInt.asUintN(64, BigInt(result_exp2 >>> 0)) << BigInt(52 & 63));
  let result_bits = BigInt.asUintN(64, exponent_bits | BigInt.asUintN(64, result_mantissa & 4503599627370495n));
  if (negative) {
    result_bits = BigInt.asUintN(64, result_bits | 9223372036854775808n);
  }
  return $i64_reinterpret_f64(result_bits);
}
function _M0MPC28internal7strconv7Decimal9new__priv() {
  return new _M0TPC28internal7strconv7Decimal($makebytes(800, 0), 0, 0, false, false, 0);
}
function _M0MPC28internal7strconv7Decimal4trim(self) {
  while (true) {
    let _tmp;
    if (self.digits_num > 0) {
      const _tmp$2 = self.digits;
      const _tmp$3 = self.digits_num - 1 | 0;
      _tmp = (_tmp$3 >>> 0 < _tmp$2.length ? _tmp$2[_tmp$3] : $oob()) === 0;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      self.digits_num = self.digits_num - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (self.digits_num === 0) {
    self.decimal_point = 0;
    return;
  } else {
    return;
  }
}
function _M0FPC28internal7strconv26parse__decimal__from__view(str) {
  const d = _M0MPC28internal7strconv7Decimal9new__priv();
  let has_dp = false;
  let has_digits = false;
  let rest;
  _L: {
    _L$2: {
      if ((str.end - str.start | 0) >= 1) {
        const _x = str.str.charCodeAt(str.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            d.negative = true;
            rest = _x$2;
            break;
          }
          case 43: {
            rest = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            break;
          }
          default: {
            break _L$2;
          }
        }
      } else {
        break _L$2;
      }
      break _L;
    }
    rest = str;
  }
  let rest$2;
  let _tmp = rest;
  while (true) {
    const rest$3 = _tmp;
    let rest$4;
    _L$2: {
      _L$3: {
        if ((rest$3.end - rest$3.start | 0) >= 1) {
          const _x = rest$3.str.charCodeAt(rest$3.start);
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
            _tmp = _x$2;
            continue;
          } else {
            if (_x === 46) {
              const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
              if (!has_dp) {
                has_dp = true;
                d.decimal_point = d.digits_num;
                _tmp = _x$2;
                continue;
              } else {
                const _bind = _M0FPC28internal7strconv11syntax__errGuE();
                if (_bind.$tag === 1) {
                  const _ok = _bind;
                  _ok._0;
                } else {
                  return _bind;
                }
              }
            } else {
              if (_x >= 48 && _x <= 57) {
                const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
                has_digits = true;
                if (_x === 48 && d.digits_num === 0) {
                  d.decimal_point = d.decimal_point - 1 | 0;
                  _tmp = _x$2;
                  continue;
                }
                if (d.digits_num < d.digits.length) {
                  const _tmp$2 = d.digits;
                  const _tmp$3 = d.digits_num;
                  if (_tmp$3 >>> 0 < _tmp$2.length) {
                    _tmp$2[_tmp$3] = (_x - 48 | 0) & 255;
                  } else {
                    $oob();
                  }
                  d.digits_num = d.digits_num + 1 | 0;
                } else {
                  if (!has_dp) {
                    d.overflowed = d.overflowed + 1 | 0;
                  }
                  if (_x !== 48) {
                    d.truncated = true;
                  }
                }
                _tmp = _x$2;
                continue;
              } else {
                rest$4 = rest$3;
                break _L$3;
              }
            }
          }
        } else {
          rest$4 = rest$3;
          break _L$3;
        }
        break _L$2;
      }
      rest$2 = rest$4;
      break;
    }
    continue;
  }
  if (has_digits) {
    if (!has_dp) {
      d.decimal_point = d.digits_num;
    }
    let rest$3;
    let rest$4;
    _L$2: {
      _L$3: {
        if ((rest$2.end - rest$2.start | 0) >= 1) {
          const _x = rest$2.str.charCodeAt(rest$2.start);
          switch (_x) {
            case 101: {
              const _x$2 = new _M0TPC16string10StringView(rest$2.str, rest$2.start + 1 | 0, rest$2.end);
              rest$4 = _x$2;
              break _L$3;
            }
            case 69: {
              const _x$3 = new _M0TPC16string10StringView(rest$2.str, rest$2.start + 1 | 0, rest$2.end);
              rest$4 = _x$3;
              break _L$3;
            }
            default: {
              rest$3 = rest$2;
            }
          }
        } else {
          rest$3 = rest$2;
        }
        break _L$2;
      }
      let exp_sign = 1;
      let rest$5;
      if ((rest$4.end - rest$4.start | 0) >= 1) {
        const _x = rest$4.str.charCodeAt(rest$4.start);
        switch (_x) {
          case 43: {
            rest$5 = new _M0TPC16string10StringView(rest$4.str, rest$4.start + 1 | 0, rest$4.end);
            break;
          }
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(rest$4.str, rest$4.start + 1 | 0, rest$4.end);
            exp_sign = -1;
            rest$5 = _x$2;
            break;
          }
          default: {
            rest$5 = rest$4;
          }
        }
      } else {
        rest$5 = rest$4;
      }
      _L$4: {
        _L$5: {
          if ((rest$5.end - rest$5.start | 0) >= 1) {
            const _x = rest$5.str.charCodeAt(rest$5.start);
            if (_x >= 48 && _x <= 57) {
              const effective_dp = d.decimal_point + d.overflowed | 0;
              const exp_limit = exp_sign > 0 ? (effective_dp < 311 ? 311 - effective_dp | 0 : 0) : effective_dp > -331 ? effective_dp + 331 | 0 : 0;
              let exp = 0;
              let rest$6;
              let _tmp$2 = rest$5;
              while (true) {
                const rest$7 = _tmp$2;
                let rest$8;
                _L$6: {
                  if ((rest$7.end - rest$7.start | 0) >= 1) {
                    const _x$2 = rest$7.str.charCodeAt(rest$7.start);
                    if (_x$2 === 95) {
                      const _x$3 = new _M0TPC16string10StringView(rest$7.str, rest$7.start + 1 | 0, rest$7.end);
                      _tmp$2 = _x$3;
                      continue;
                    } else {
                      if (_x$2 >= 48 && _x$2 <= 57) {
                        const _x$3 = new _M0TPC16string10StringView(rest$7.str, rest$7.start + 1 | 0, rest$7.end);
                        if (exp < exp_limit) {
                          exp = (Math.imul(exp, 10) | 0) + (_x$2 - 48 | 0) | 0;
                          if (exp > exp_limit) {
                            exp = exp_limit;
                          }
                        }
                        _tmp$2 = _x$3;
                        continue;
                      } else {
                        rest$8 = rest$7;
                        break _L$6;
                      }
                    }
                  } else {
                    rest$8 = rest$7;
                    break _L$6;
                  }
                }
                rest$6 = rest$8;
                break;
              }
              d.decimal_point = d.decimal_point + (Math.imul(exp_sign, exp) | 0) | 0;
              rest$3 = rest$6;
            } else {
              break _L$5;
            }
          } else {
            break _L$5;
          }
          break _L$4;
        }
        const _bind = _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE();
        if (_bind.$tag === 1) {
          const _ok = _bind;
          rest$3 = _ok._0;
        } else {
          return _bind;
        }
      }
    }
    if ((rest$3.end - rest$3.start | 0) === 0) {
      _M0MPC28internal7strconv7Decimal4trim(d);
      return new _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok(d);
    } else {
      return _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE();
    }
  } else {
    return _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE();
  }
}
function _M0FPC28internal7strconv20parse__decimal__priv(str) {
  return _M0FPC28internal7strconv26parse__decimal__from__view(str);
}
function _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, negative) {
  const biased_exp = exponent - _M0FPC28internal7strconv12double__info.bias | 0;
  let bits = BigInt.asUintN(64, mantissa & BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)) - 1n));
  const exp_bits = BigInt.asUintN(64, BigInt(biased_exp & ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)));
  bits = BigInt.asUintN(64, bits | BigInt.asUintN(64, exp_bits << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)));
  if (negative) {
    bits = BigInt.asUintN(64, bits | BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)) << BigInt(_M0FPC28internal7strconv12double__info.exponent_bits & 63)));
  }
  return bits;
}
function _M0MPC28internal7strconv7Decimal17should__round__up(self, d) {
  if (d < 0 || d >= self.digits_num) {
    return false;
  }
  let _tmp;
  const _tmp$2 = self.digits;
  if ((d >>> 0 < _tmp$2.length ? _tmp$2[d] : $oob()) === 5) {
    _tmp = (d + 1 | 0) === self.digits_num;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    if (self.truncated) {
      return true;
    }
    let _tmp$3;
    if (d > 0) {
      const _tmp$4 = self.digits;
      const _tmp$5 = d - 1 | 0;
      _tmp$3 = ((_tmp$5 >>> 0 < _tmp$4.length ? _tmp$4[_tmp$5] : $oob()) % 2 | 0) !== 0;
    } else {
      _tmp$3 = false;
    }
    return _tmp$3;
  }
  const _tmp$3 = self.digits;
  return (d >>> 0 < _tmp$3.length ? _tmp$3[d] : $oob()) >= 5;
}
function _M0MPC28internal7strconv7Decimal16rounded__integer(self) {
  if (self.decimal_point > 20) {
    return 18446744073709551615n;
  }
  let _tmp = 0n;
  let _tmp$2 = 0;
  while (true) {
    const n = _tmp;
    const i = _tmp$2;
    if (i < self.decimal_point && i < self.digits_num) {
      const _tmp$3 = BigInt.asUintN(64, n * 10n);
      const _tmp$4 = self.digits;
      const _p = i >>> 0 < _tmp$4.length ? _tmp$4[i] : $oob();
      _tmp = BigInt.asUintN(64, _tmp$3 + BigInt.asUintN(64, BigInt(_p)));
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      let n$2;
      let _tmp$3 = n;
      let _tmp$4 = i;
      while (true) {
        const n$3 = _tmp$3;
        const i$2 = _tmp$4;
        if (i$2 < self.decimal_point) {
          _tmp$3 = BigInt.asUintN(64, n$3 * 10n);
          _tmp$4 = i$2 + 1 | 0;
          continue;
        } else {
          n$2 = n$3;
          break;
        }
      }
      return _M0MPC28internal7strconv7Decimal17should__round__up(self, self.decimal_point) ? BigInt.asUintN(64, n$2 + 1n) : n$2;
    }
  }
}
function _M0MPC28internal7strconv7Decimal11new__digits(self, s) {
  const new_digits = (s >>> 0 < _M0FPC28internal7strconv19left__shift__cheats.length ? _M0FPC28internal7strconv19left__shift__cheats[s] : $oob())._0;
  const cheat_num = (s >>> 0 < _M0FPC28internal7strconv19left__shift__cheats.length ? _M0FPC28internal7strconv19left__shift__cheats[s] : $oob())._1;
  const _bind = cheat_num.length;
  let less;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const code_unit = cheat_num.charCodeAt(i);
      if (i >= self.digits_num) {
        less = true;
        break;
      }
      const d = code_unit - 48 | 0;
      const _tmp$2 = self.digits;
      if ((i >>> 0 < _tmp$2.length ? _tmp$2[i] : $oob()) !== d) {
        const _tmp$3 = self.digits;
        less = (i >>> 0 < _tmp$3.length ? _tmp$3[i] : $oob()) < d;
        break;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      less = false;
      break;
    }
  }
  return less ? new_digits - 1 | 0 : new_digits;
}
function _M0MPC28internal7strconv7Decimal11left__shift(self, s) {
  const new_digits = _M0MPC28internal7strconv7Decimal11new__digits(self, s);
  let read_index = self.digits_num - 1 | 0;
  let write_index = self.digits_num + new_digits | 0;
  let acc = 0n;
  while (true) {
    if (read_index >= 0) {
      const _tmp = self.digits;
      const _tmp$2 = read_index;
      const _p = _tmp$2 >>> 0 < _tmp.length ? _tmp[_tmp$2] : $oob();
      const d = BigInt.asUintN(64, BigInt(_p));
      acc = BigInt.asUintN(64, acc + BigInt.asUintN(64, d << BigInt(s & 63)));
      if (10n === 0n) {
        $panic();
      }
      const quo = BigInt.asUintN(64, BigInt.asIntN(64, acc) / BigInt.asIntN(64, 10n));
      const rem = Number(BigInt.asIntN(32, BigInt.asUintN(64, acc - BigInt.asUintN(64, quo * 10n)))) | 0;
      write_index = write_index - 1 | 0;
      if (write_index < self.digits.length) {
        const _tmp$3 = self.digits;
        const _tmp$4 = write_index;
        if (_tmp$4 >>> 0 < _tmp$3.length) {
          _tmp$3[_tmp$4] = rem & 255;
        } else {
          $oob();
        }
      } else {
        if (rem !== 0) {
          self.truncated = true;
        }
      }
      acc = quo;
      read_index = read_index - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    if (BigInt.asIntN(64, acc) > BigInt.asIntN(64, 0n)) {
      if (10n === 0n) {
        $panic();
      }
      const quo = BigInt.asUintN(64, BigInt.asIntN(64, acc) / BigInt.asIntN(64, 10n));
      const rem = Number(BigInt.asIntN(32, BigInt.asUintN(64, acc - BigInt.asUintN(64, 10n * quo)))) | 0;
      write_index = write_index - 1 | 0;
      if (write_index < self.digits.length) {
        const _tmp = self.digits;
        const _tmp$2 = write_index;
        if (_tmp$2 >>> 0 < _tmp.length) {
          _tmp[_tmp$2] = rem & 255;
        } else {
          $oob();
        }
      } else {
        if (rem !== 0) {
          self.truncated = true;
        }
      }
      acc = quo;
      continue;
    } else {
      break;
    }
  }
  self.digits_num = self.digits_num + new_digits | 0;
  if (self.digits_num > self.digits.length) {
    self.digits_num = self.digits.length;
  }
  self.decimal_point = self.decimal_point + new_digits | 0;
  _M0MPC28internal7strconv7Decimal4trim(self);
}
function _M0MPC28internal7strconv7Decimal12right__shift(self, s) {
  let read_index = 0;
  let write_index = 0;
  let acc = 0n;
  while (true) {
    if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63))) === BigInt.asUintN(64, 0n)) {
      if (read_index >= self.digits_num) {
        while (true) {
          if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63))) === BigInt.asUintN(64, 0n)) {
            acc = BigInt.asUintN(64, acc * 10n);
            read_index = read_index + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        break;
      }
      const _tmp = self.digits;
      const _tmp$2 = read_index;
      const d = _tmp$2 >>> 0 < _tmp.length ? _tmp[_tmp$2] : $oob();
      acc = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(d)));
      read_index = read_index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  self.decimal_point = self.decimal_point - (read_index - 1 | 0) | 0;
  const mask = BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(s & 63)) - 1n);
  while (true) {
    if (read_index < self.digits_num) {
      const out = BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63));
      const _tmp = self.digits;
      const _tmp$2 = write_index;
      if (_tmp$2 >>> 0 < _tmp.length) {
        _tmp[_tmp$2] = (Number(BigInt.asIntN(32, out)) | 0) & 255;
      } else {
        $oob();
      }
      write_index = write_index + 1 | 0;
      acc = BigInt.asUintN(64, acc & mask);
      const _tmp$3 = self.digits;
      const _tmp$4 = read_index;
      const d = _tmp$4 >>> 0 < _tmp$3.length ? _tmp$3[_tmp$4] : $oob();
      acc = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(d)));
      read_index = read_index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    if (BigInt.asUintN(64, acc) > BigInt.asUintN(64, 0n)) {
      const out = BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63));
      if (write_index < self.digits.length) {
        const _tmp = self.digits;
        const _tmp$2 = write_index;
        if (_tmp$2 >>> 0 < _tmp.length) {
          _tmp[_tmp$2] = (Number(BigInt.asIntN(32, out)) | 0) & 255;
        } else {
          $oob();
        }
        write_index = write_index + 1 | 0;
      } else {
        if (BigInt.asUintN(64, out) > BigInt.asUintN(64, 0n)) {
          self.truncated = true;
        }
      }
      acc = BigInt.asUintN(64, acc & mask);
      acc = BigInt.asUintN(64, acc * 10n);
      continue;
    } else {
      break;
    }
  }
  self.digits_num = write_index;
  _M0MPC28internal7strconv7Decimal4trim(self);
}
function _M0MPC28internal7strconv7Decimal11shift__priv(self, s) {
  if (self.digits_num === 0) {
    return undefined;
  }
  let s$2 = s;
  if (s$2 > 0) {
    while (true) {
      if (s$2 > 59) {
        _M0MPC28internal7strconv7Decimal11left__shift(self, 59);
        s$2 = s$2 - 59 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MPC28internal7strconv7Decimal11left__shift(self, s$2);
  }
  if (s$2 < 0) {
    while (true) {
      if (s$2 < -59) {
        _M0MPC28internal7strconv7Decimal12right__shift(self, 59);
        s$2 = s$2 + 59 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MPC28internal7strconv7Decimal12right__shift(self, -s$2 | 0);
    return;
  } else {
    return;
  }
}
function _M0MPC28internal7strconv7Decimal16to__double__priv(self) {
  let exponent = 0;
  let mantissa = 0n;
  const effective_dp = self.decimal_point + self.overflowed | 0;
  if (self.digits_num === 0 || effective_dp < -330) {
    mantissa = 0n;
    exponent = _M0FPC28internal7strconv12double__info.bias;
    const bits = _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, self.negative);
    return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok($i64_reinterpret_f64(bits));
  }
  if (self.decimal_point > 310) {
    const _bind = _M0FPC28internal7strconv10range__errGuE();
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  self.decimal_point = self.decimal_point + self.overflowed | 0;
  while (true) {
    if (self.decimal_point > 0) {
      let n;
      if (self.decimal_point >= _M0FPC28internal7strconv6powtab.length) {
        n = 60;
      } else {
        const _p = self.decimal_point;
        n = _p >>> 0 < _M0FPC28internal7strconv6powtab.length ? _M0FPC28internal7strconv6powtab[_p] : $oob();
      }
      _M0MPC28internal7strconv7Decimal11shift__priv(self, -n | 0);
      exponent = exponent + n | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    let _tmp;
    if (self.decimal_point < 0) {
      _tmp = true;
    } else {
      let _tmp$2;
      if (self.decimal_point === 0) {
        const _tmp$3 = self.digits;
        _tmp$2 = (0 >>> 0 < _tmp$3.length ? _tmp$3[0] : $oob()) < 5;
      } else {
        _tmp$2 = false;
      }
      _tmp = _tmp$2;
    }
    if (_tmp) {
      let n;
      if ((-self.decimal_point | 0) >= _M0FPC28internal7strconv6powtab.length) {
        n = 60;
      } else {
        const _p = -self.decimal_point | 0;
        n = _p >>> 0 < _M0FPC28internal7strconv6powtab.length ? _M0FPC28internal7strconv6powtab[_p] : $oob();
      }
      _M0MPC28internal7strconv7Decimal11shift__priv(self, n);
      exponent = exponent - n | 0;
      continue;
    } else {
      break;
    }
  }
  exponent = exponent - 1 | 0;
  if (exponent < (_M0FPC28internal7strconv12double__info.bias + 1 | 0)) {
    const n = (_M0FPC28internal7strconv12double__info.bias + 1 | 0) - exponent | 0;
    _M0MPC28internal7strconv7Decimal11shift__priv(self, -n | 0);
    exponent = exponent + n | 0;
  }
  if ((exponent - _M0FPC28internal7strconv12double__info.bias | 0) >= ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)) {
    const _bind = _M0FPC28internal7strconv10range__errGuE();
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  _M0MPC28internal7strconv7Decimal11shift__priv(self, _M0FPC28internal7strconv12double__info.mantissa_bits + 1 | 0);
  mantissa = _M0MPC28internal7strconv7Decimal16rounded__integer(self);
  if (BigInt.asUintN(64, mantissa) === BigInt.asUintN(64, BigInt.asUintN(64, 2n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)))) {
    mantissa = BigInt.asUintN(64, BigInt.asIntN(64, mantissa) >> BigInt(1 & 63));
    exponent = exponent + 1 | 0;
    if ((exponent - _M0FPC28internal7strconv12double__info.bias | 0) >= ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)) {
      const _bind = _M0FPC28internal7strconv10range__errGuE();
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _ok._0;
      } else {
        return _bind;
      }
    }
  }
  if (BigInt.asUintN(64, BigInt.asUintN(64, mantissa & BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)))) === BigInt.asUintN(64, 0n)) {
    exponent = _M0FPC28internal7strconv12double__info.bias;
  }
  const bits = _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, self.negative);
  return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok($i64_reinterpret_f64(bits));
}
function _M0FPC28internal7strconv17pow10__fast__path(exponent) {
  const _p = exponent & 31;
  return _p >>> 0 < _M0FPC28internal7strconv5table.length ? _M0FPC28internal7strconv5table[_p] : $oob();
}
function _M0MPC28internal7strconv6Number14is__fast__path(self) {
  return BigInt.asIntN(64, _M0FPC28internal7strconv25min__exponent__fast__path) <= BigInt.asIntN(64, self.exponent) && (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, _M0FPC28internal7strconv36max__exponent__disguised__fast__path) && (BigInt.asUintN(64, self.mantissa) <= BigInt.asUintN(64, _M0FPC28internal7strconv25max__mantissa__fast__path) && !self.many_digits));
}
function _M0MPC28internal7strconv6Number15try__fast__path(self) {
  if (_M0MPC28internal7strconv6Number14is__fast__path(self)) {
    let value;
    if (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, _M0FPC28internal7strconv25max__exponent__fast__path)) {
      const value$2 = $f64_convert_i64_u(BigInt.asUintN(64, self.mantissa));
      value = BigInt.asIntN(64, self.exponent) < BigInt.asIntN(64, 0n) ? value$2 / _M0FPC28internal7strconv17pow10__fast__path(-(Number(BigInt.asIntN(32, self.exponent)) | 0) | 0) : value$2 * _M0FPC28internal7strconv17pow10__fast__path(Number(BigInt.asIntN(32, self.exponent)) | 0);
    } else {
      const shift = BigInt.asUintN(64, self.exponent - _M0FPC28internal7strconv25max__exponent__fast__path);
      const _tmp = self.mantissa;
      const _p = Number(BigInt.asIntN(32, shift)) | 0;
      const _bind = _M0FPC28internal7strconv12checked__mul(_tmp, _p >>> 0 < _M0FPC28internal7strconv10int__pow10.length ? _M0FPC28internal7strconv10int__pow10[_p] : $oob());
      if (_bind === undefined) {
        return _M0DTPC16option6OptionGdE4None__;
      } else {
        const _Some = _bind;
        const _mantissa = _Some;
        if (BigInt.asUintN(64, _mantissa) > BigInt.asUintN(64, _M0FPC28internal7strconv25max__mantissa__fast__path)) {
          return _M0DTPC16option6OptionGdE4None__;
        }
        value = $f64_convert_i64_u(BigInt.asUintN(64, _mantissa)) * _M0FPC28internal7strconv17pow10__fast__path(Number(BigInt.asIntN(32, _M0FPC28internal7strconv25max__exponent__fast__path)) | 0);
      }
    }
    return new _M0DTPC16option6OptionGdE4Some(self.negative ? -value : value);
  } else {
    return _M0DTPC16option6OptionGdE4None__;
  }
}
function _M0FPC28internal7strconv13parse__double(str) {
  if (!((str.end - str.start | 0) === 0)) {
    if (_M0FPC28internal7strconv17check__underscore(str)) {
      const _bind = _M0FPC28internal7strconv13parse__number(str);
      let _bind$2;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _bind$2 = _ok._0;
      } else {
        return _bind;
      }
      if (_bind$2 === undefined) {
        return _M0FPC28internal7strconv15parse__inf__nan(str);
      } else {
        const _Some = _bind$2;
        const _num = _Some;
        const _bind$3 = _M0MPC28internal7strconv6Number15try__fast__path(_num);
        if (_bind$3.$tag === 1) {
          const _Some$2 = _bind$3;
          const _value = _Some$2._0;
          return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_value);
        } else {
          const fast = _num.many_digits ? _M0FPC16double14not__a__number : _M0FPC28internal7strconv20try__eisel__lemire64(_num.mantissa, _num.exponent, _num.negative);
          if (fast !== fast) {
            const _bind$4 = _M0FPC28internal7strconv20parse__decimal__priv(str);
            let _tmp;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp = _ok._0;
            } else {
              return _bind$4;
            }
            return _M0MPC28internal7strconv7Decimal16to__double__priv(_tmp);
          } else {
            return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(fast);
          }
        }
      }
    } else {
      return _M0FPC28internal7strconv11syntax__errGdE();
    }
  } else {
    return _M0FPC28internal7strconv11syntax__errGdE();
  }
}
function _M0MPC14json4Json4JsonGdE(value) {
  return _M0IPC16double6DoublePC14json6ToJson8to__json(value);
}
function _M0FPC14json20offset__to__position(input, offset) {
  const _bind = _M0MPC16string10StringView11code__units(input);
  const _bind$2 = _bind.end - _bind.start | 0;
  const _bind$3 = offset < 0 ? 0 : offset > _bind$2 ? _bind$2 : offset;
  const _bind_buf = _bind.buf;
  const _bind_start = _bind.start;
  const _bind_end = _bind$3 + _bind.start | 0;
  const _bind$4 = _bind_end - _bind_start | 0;
  let _tmp = 0;
  let _tmp$2 = 1;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp;
    const line = _tmp$2;
    const column = _tmp$3;
    if (_ < _bind$4) {
      const code_unit = _bind_buf[_bind_start + _ | 0];
      if (code_unit === 10) {
        _tmp = _ + 1 | 0;
        _tmp$2 = line + 1 | 0;
        _tmp$3 = 0;
        continue;
      } else {
        _tmp = _ + 1 | 0;
        _tmp$3 = column + 1 | 0;
        continue;
      }
    } else {
      return new _M0TPC14json8Position(line, column);
    }
  }
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGORPC14json4JsonE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGsE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGiE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0IPC16double6DoublePC14json6ToJson8to__json(self) {
  if (self !== self) {
    const _p = "NaN";
    return new _M0DTPC14json4Json6String(_p);
  } else {
    if (self > $i64_reinterpret_f64(9218868437227405311n)) {
      const _p = "Infinity";
      return new _M0DTPC14json4Json6String(_p);
    } else {
      if (self < $i64_reinterpret_f64(18442240474082181119n)) {
        const _p = "-Infinity";
        return new _M0DTPC14json4Json6String(_p);
      } else {
        const _p = undefined;
        return new _M0DTPC14json4Json6Number(self, _p);
      }
    }
  }
}
function _M0MPC14json12ParseContext21lex__skip__whitespace(ctx) {
  const end = ctx.end_offset;
  let _tmp;
  let _tmp$2 = ctx.offset;
  _L: while (true) {
    const offset = _tmp$2;
    if (offset >= end) {
      _tmp = offset;
      break;
    }
    _L$2: {
      const _bind = ctx.input;
      const _bind$2 = _bind.str.charCodeAt(_bind.start + offset | 0);
      switch (_bind$2) {
        case 32: {
          break _L$2;
        }
        case 9: {
          break _L$2;
        }
        case 13: {
          break _L$2;
        }
        case 10: {
          break _L$2;
        }
        default: {
          _tmp = offset;
          break _L;
        }
      }
    }
    _tmp$2 = offset + 1 | 0;
    continue;
  }
  ctx.offset = _tmp;
}
function _M0FPC14json12checked__mul(a, b) {
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 0n) || BigInt.asUintN(64, b) === BigInt.asUintN(64, 0n)) {
    return _M0FPC14json12checked__mulN6constrS3929;
  }
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 1n)) {
    return b;
  }
  if (BigInt.asUintN(64, b) === BigInt.asUintN(64, 1n)) {
    return a;
  }
  if ($i64_clz(b) === 0 || $i64_clz(a) === 0) {
    return undefined;
  }
  if (b === 0n) {
    $panic();
  }
  const quotient = BigInt.asUintN(64, BigInt.asUintN(64, 18446744073709551615n) / BigInt.asUintN(64, b));
  return BigInt.asUintN(64, a) > BigInt.asUintN(64, quotient) ? undefined : BigInt.asUintN(64, a * b);
}
function _M0FPC14json23json__pow10__fast__path(exponent) {
  const _p = exponent & 31;
  return _p >>> 0 < _M0FPC14json12pow10__table.length ? _M0FPC14json12pow10__table[_p] : $oob();
}
function _M0MPC14json14JsonNumberScan17try__fast__double(self) {
  if (BigInt.asUintN(64, self.mantissa) === BigInt.asUintN(64, 0n)) {
    return self.negative ? -0 : 0;
  }
  if (self.many_digits || (BigInt.asIntN(64, self.exponent) < BigInt.asIntN(64, 18446744073709551594n) || (BigInt.asIntN(64, self.exponent) > BigInt.asIntN(64, 37n) || BigInt.asUintN(64, self.mantissa) > BigInt.asUintN(64, 9007199254740992n)))) {
    return _M0FPC16double14not__a__number;
  }
  let value;
  if (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, 22n)) {
    const value$2 = $f64_convert_i64_u(BigInt.asUintN(64, self.mantissa));
    value = BigInt.asIntN(64, self.exponent) < BigInt.asIntN(64, 0n) ? value$2 / _M0FPC14json23json__pow10__fast__path(-(Number(BigInt.asIntN(32, self.exponent)) | 0) | 0) : value$2 * _M0FPC14json23json__pow10__fast__path(Number(BigInt.asIntN(32, self.exponent)) | 0);
  } else {
    const shift = BigInt.asUintN(64, self.exponent - 22n);
    const _tmp = self.mantissa;
    const _p = Number(BigInt.asIntN(32, shift)) | 0;
    const _bind = _M0FPC14json12checked__mul(_tmp, _p >>> 0 < _M0FPC14json17int__pow10__table.length ? _M0FPC14json17int__pow10__table[_p] : $oob());
    if (_bind === undefined) {
      return _M0FPC16double14not__a__number;
    } else {
      const _Some = _bind;
      const _mantissa = _Some;
      if (BigInt.asUintN(64, _mantissa) > BigInt.asUintN(64, 9007199254740992n)) {
        return _M0FPC16double14not__a__number;
      }
      value = $f64_convert_i64_u(BigInt.asUintN(64, _mantissa)) * _M0FPC14json23json__pow10__fast__path(22);
    }
  }
  return self.negative ? -value : value;
}
function _M0MPC14json12ParseContext17lex__integer__end(ctx, start, end) {
  const _bind = ctx.input;
  const negative = _bind.str.charCodeAt(_bind.start + start | 0) === 45;
  const number_start = negative ? start + 1 | 0 : start;
  let _tmp = number_start;
  let _tmp$2 = 0n;
  while (true) {
    const i = _tmp;
    const acc = _tmp$2;
    if (i >= end) {
      const value = negative ? BigInt.asUintN(64, -acc) : acc;
      const _bind$2 = $f64_convert_i64(BigInt.asIntN(64, value));
      const _bind$3 = undefined;
      return new _M0TPC14json11LexedNumber(_bind$3, _bind$2);
    }
    const _bind$2 = ctx.input;
    const digit = BigInt.asUintN(64, BigInt(_bind$2.str.charCodeAt(_bind$2.start + i | 0) - 48 | 0));
    if (10n === 0n) {
      $panic();
    }
    if (BigInt.asIntN(64, acc) > BigInt.asIntN(64, BigInt.asUintN(64, BigInt.asIntN(64, BigInt.asUintN(64, 9007199254740991n - digit)) / BigInt.asIntN(64, 10n)))) {
      const s = _M0MPC16string10StringView12unsafe__view(ctx.input, start, end);
      let _try_err;
      _L: {
        const _bind$3 = _M0FPC28internal7strconv13parse__double(s);
        let value;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          value = _ok._0;
        } else {
          const _err = _bind$3;
          _try_err = _err._0;
          break _L;
        }
        const _bind$4 = s;
        return new _M0TPC14json11LexedNumber(_bind$4, value);
      }
      let _tmp$3;
      if (negative) {
        const _bind$3 = s;
        _tmp$3 = new _M0TPC14json11LexedNumber(_bind$3, _M0FPC16double13neg__infinity);
      } else {
        const _bind$3 = s;
        _tmp$3 = new _M0TPC14json11LexedNumber(_bind$3, _M0FPC16double8infinity);
      }
      return _tmp$3;
    }
    _tmp = i + 1 | 0;
    _tmp$2 = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + digit);
    continue;
  }
}
function _M0MPC14json12ParseContext18scan__json__number(ctx, start, end) {
  const _bind = ctx.input;
  const negative = _bind.str.charCodeAt(_bind.start + start | 0) === 45;
  let has_decimal = false;
  let has_exponent = false;
  let exponent_negative = false;
  let exponent_part = 0n;
  let fractional_digits = 0;
  let mantissa = 0n;
  let significant_digits = 0;
  let seen_nonzero = false;
  const _bind$2 = negative ? start + 1 | 0 : start;
  let _tmp = _bind$2;
  while (true) {
    const i = _tmp;
    if (i < end) {
      _L: {
        _L$2: {
          const _bind$3 = ctx.input;
          const _bind$4 = _bind$3.str.charCodeAt(_bind$3.start + i | 0);
          if (_bind$4 >= 48 && _bind$4 <= 57) {
            const digit = _bind$4 - 48 | 0;
            if (has_exponent) {
              if (BigInt.asIntN(64, exponent_part) < BigInt.asIntN(64, 100000n)) {
                const next_exponent = BigInt.asUintN(64, BigInt.asUintN(64, exponent_part * 10n) + BigInt.asUintN(64, BigInt(digit)));
                exponent_part = BigInt.asIntN(64, next_exponent) > BigInt.asIntN(64, 100000n) ? 100000n : next_exponent;
              }
            } else {
              if (has_decimal) {
                fractional_digits = fractional_digits + 1 | 0;
              }
              if (digit !== 0 || seen_nonzero) {
                seen_nonzero = true;
                significant_digits = significant_digits + 1 | 0;
                if (significant_digits <= 19) {
                  mantissa = BigInt.asUintN(64, BigInt.asUintN(64, mantissa * 10n) + BigInt.asUintN(64, BigInt(digit >>> 0)));
                }
              }
            }
          } else {
            if (_bind$4 === 46) {
              has_decimal = true;
            } else {
              if (_bind$4 === 101) {
                break _L$2;
              } else {
                if (_bind$4 === 69) {
                  break _L$2;
                }
              }
            }
          }
          break _L;
        }
        has_exponent = true;
        if ((i + 1 | 0) < end) {
          const _bind$3 = ctx.input;
          const next = _bind$3.str.charCodeAt(_bind$3.start + (i + 1 | 0) | 0);
          if (next === 45) {
            exponent_negative = true;
          }
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const exponent_part$2 = exponent_negative ? BigInt.asUintN(64, -exponent_part) : exponent_part;
  return new _M0TPC14json14JsonNumberScan(negative, !has_decimal && !has_exponent, mantissa, BigInt.asUintN(64, exponent_part$2 - BigInt.asUintN(64, BigInt(fractional_digits))), significant_digits > 19);
}
function _M0MPC14json12ParseContext18lex__number__value(ctx, start, end) {
  const scan = _M0MPC14json12ParseContext18scan__json__number(ctx, start, end);
  if (scan.is_integer) {
    if (!scan.many_digits && (BigInt.asUintN(64, scan.exponent) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, scan.mantissa) <= BigInt.asUintN(64, 9007199254740991n))) {
      const v = $f64_convert_i64(BigInt.asIntN(64, scan.mantissa));
      const value = scan.negative ? -v : v;
      const _bind = undefined;
      return new _M0TPC14json11LexedNumber(_bind, value);
    }
    return _M0MPC14json12ParseContext17lex__integer__end(ctx, start, end);
  }
  const fast = _M0MPC14json14JsonNumberScan17try__fast__double(scan);
  if (!(fast !== fast)) {
    const _bind = undefined;
    return new _M0TPC14json11LexedNumber(_bind, fast);
  }
  if (!scan.many_digits) {
    const fast$2 = _M0FPC28internal7strconv20try__eisel__lemire64(scan.mantissa, scan.exponent, scan.negative);
    if (!(fast$2 !== fast$2)) {
      const _bind = undefined;
      return new _M0TPC14json11LexedNumber(_bind, fast$2);
    }
  }
  const s = _M0MPC16string10StringView12unsafe__view(ctx.input, start, end);
  let _try_err;
  _L: {
    const _bind = _M0FPC28internal7strconv13parse__double(s);
    let d;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      d = _ok._0;
    } else {
      const _err = _bind;
      _try_err = _err._0;
      break _L;
    }
    const _bind$2 = undefined;
    return new _M0TPC14json11LexedNumber(_bind$2, d);
  }
  if (scan.negative) {
    const _bind = s;
    return new _M0TPC14json11LexedNumber(_bind, _M0FPC16double13neg__infinity);
  } else {
    const _bind = s;
    return new _M0TPC14json11LexedNumber(_bind, _M0FPC16double8infinity);
  }
}
function _M0MPC14json12ParseContext16lex__number__end(ctx, start, end) {
  const number = _M0MPC14json12ParseContext18lex__number__value(ctx, start, end);
  if (ctx.preserve_number_repr) {
    const _bind = number.value;
    const _bind$2 = _M0MPC16string10StringView12unsafe__view(ctx.input, start, end);
    return new _M0TPC14json11LexedNumber(_bind$2, _bind);
  } else {
    return number;
  }
}
function _M0MPC14json12ParseContext10read__char(ctx) {
  if (ctx.offset < ctx.end_offset) {
    const _bind = ctx.input;
    const c1 = _bind.str.charCodeAt(_bind.start + ctx.offset | 0);
    ctx.offset = ctx.offset + 1 | 0;
    if (c1 >= 55296 && c1 <= 56319) {
      if (ctx.offset < ctx.end_offset) {
        const _bind$2 = ctx.input;
        const c2 = _bind$2.str.charCodeAt(_bind$2.start + ctx.offset | 0);
        if (c2 >= 56320 && c2 <= 57343) {
          ctx.offset = ctx.offset + 1 | 0;
          const c3 = ((c1 << 10) + c2 | 0) - 56613888 | 0;
          return c3;
        }
      }
    }
    return c1;
  } else {
    return -1;
  }
}
function _M0MPC14json12ParseContext16lex__hex__digits(ctx, n) {
  let _tmp;
  let _tmp$2 = 0;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$2;
    const r = _tmp$3;
    if (_ < n) {
      const _bind = _M0MPC14json12ParseContext10read__char(ctx);
      let d;
      if (_bind === -1) {
        return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
      } else {
        const _Some = _bind;
        const _x = _Some;
        if (_x >= 48 && _x <= 57) {
          d = _x - 48 | 0;
        } else {
          if (_x >= 65 && _x <= 70) {
            d = (_x - 65 | 0) + 10 | 0;
          } else {
            if (_x >= 97 && _x <= 102) {
              d = (_x - 97 | 0) + 10 | 0;
            } else {
              const _p = _x;
              const _bind$2 = _M0MPC14json12ParseContext21invalid__char_2einnerGiE(ctx, -(_p <= 65535 ? 1 : 2) | 0);
              if (_bind$2.$tag === 1) {
                const _ok = _bind$2;
                d = _ok._0;
              } else {
                return _bind$2;
              }
            }
          }
        }
      }
      _tmp$2 = _ + 1 | 0;
      _tmp$3 = r << 4 | d;
      continue;
    } else {
      _tmp = r;
      break;
    }
  }
  return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE2Ok(_tmp);
}
function _M0MPC14json12ParseContext19unpaired__surrogateGuE(ctx, escape_start) {
  return _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, escape_start - ctx.offset | 0);
}
function _M0MPC14json12ParseContext17lex__string__slow(ctx, run_start) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let start = run_start;
  const end = ctx.end_offset;
  let _tmp = ctx.offset;
  while (true) {
    const i = _tmp;
    if (i < end) {
      const _bind = ctx.input;
      const c = _bind.str.charCodeAt(_bind.start + i | 0);
      if (c === 34) {
        ctx.offset = i + 1 | 0;
        if (start > 0 && i > start) {
          _M0IPB13StringBuilderPB6Logger11write__view(buf, _M0MPC16string10StringView21clamped__view_2einner(ctx.input, start, i));
        }
        break;
      } else {
        if (c === 92) {
          ctx.offset = i + 1 | 0;
          if (start > 0 && i > start) {
            _M0IPB13StringBuilderPB6Logger11write__view(buf, _M0MPC16string10StringView21clamped__view_2einner(ctx.input, start, i));
          }
          const _bind$2 = _M0MPC14json12ParseContext10read__char(ctx);
          if (_bind$2 === -1) {
            return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
          } else {
            const _Some = _bind$2;
            const _x = _Some;
            switch (_x) {
              case 98: {
                _M0IPB13StringBuilderPB6Logger11write__char(buf, 8);
                break;
              }
              case 102: {
                _M0IPB13StringBuilderPB6Logger11write__char(buf, 12);
                break;
              }
              case 110: {
                _M0IPB13StringBuilderPB6Logger11write__char(buf, 10);
                break;
              }
              case 114: {
                _M0IPB13StringBuilderPB6Logger11write__char(buf, 13);
                break;
              }
              case 116: {
                _M0IPB13StringBuilderPB6Logger11write__char(buf, 9);
                break;
              }
              case 34: {
                _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
                break;
              }
              case 92: {
                _M0IPB13StringBuilderPB6Logger11write__char(buf, 92);
                break;
              }
              case 47: {
                _M0IPB13StringBuilderPB6Logger11write__char(buf, 47);
                break;
              }
              case 117: {
                const escape_start = ctx.offset - 2 | 0;
                const _bind$3 = _M0MPC14json12ParseContext16lex__hex__digits(ctx, 4);
                let c$2;
                if (_bind$3.$tag === 1) {
                  const _ok = _bind$3;
                  c$2 = _ok._0;
                } else {
                  return _bind$3;
                }
                if (c$2 >= 55296 && c$2 <= 56319) {
                  const _bind$4 = _M0MPC14json12ParseContext10read__char(ctx);
                  if (_bind$4 === -1) {
                    return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
                  } else {
                    const _Some$2 = _bind$4;
                    const _x$2 = _Some$2;
                    if (_x$2 === 92) {
                    } else {
                      const _bind$5 = _M0MPC14json12ParseContext19unpaired__surrogateGuE(ctx, escape_start);
                      if (_bind$5.$tag === 1) {
                        const _ok = _bind$5;
                        _ok._0;
                      } else {
                        return _bind$5;
                      }
                    }
                  }
                  const _bind$5 = _M0MPC14json12ParseContext10read__char(ctx);
                  if (_bind$5 === -1) {
                    return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
                  } else {
                    const _Some$2 = _bind$5;
                    const _x$2 = _Some$2;
                    if (_x$2 === 117) {
                    } else {
                      const _bind$6 = _M0MPC14json12ParseContext19unpaired__surrogateGuE(ctx, escape_start);
                      if (_bind$6.$tag === 1) {
                        const _ok = _bind$6;
                        _ok._0;
                      } else {
                        return _bind$6;
                      }
                    }
                  }
                  const _bind$6 = _M0MPC14json12ParseContext16lex__hex__digits(ctx, 4);
                  let c2;
                  if (_bind$6.$tag === 1) {
                    const _ok = _bind$6;
                    c2 = _ok._0;
                  } else {
                    return _bind$6;
                  }
                  if (c2 >= 56320 && c2 <= 57343) {
                    const combined = ((c$2 << 10) + c2 | 0) - 56613888 | 0;
                    _M0IPB13StringBuilderPB6Logger11write__char(buf, combined);
                  } else {
                    const _bind$7 = _M0MPC14json12ParseContext19unpaired__surrogateGuE(ctx, escape_start);
                    if (_bind$7.$tag === 1) {
                      const _ok = _bind$7;
                      _ok._0;
                    } else {
                      return _bind$7;
                    }
                  }
                } else {
                  if (c$2 >= 56320 && c$2 <= 57343) {
                    const _bind$4 = _M0MPC14json12ParseContext19unpaired__surrogateGuE(ctx, escape_start);
                    if (_bind$4.$tag === 1) {
                      const _ok = _bind$4;
                      _ok._0;
                    } else {
                      return _bind$4;
                    }
                  } else {
                    _M0IPB13StringBuilderPB6Logger11write__char(buf, c$2);
                  }
                }
                break;
              }
              default: {
                const _p = _x;
                const _bind$4 = _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, -(_p <= 65535 ? 1 : 2) | 0);
                if (_bind$4.$tag === 1) {
                  const _ok = _bind$4;
                  _ok._0;
                } else {
                  return _bind$4;
                }
              }
            }
          }
          start = ctx.offset;
          _tmp = ctx.offset;
          continue;
        } else {
          if (c < 32) {
            ctx.offset = i + 1 | 0;
            const _bind$2 = _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, -1);
            if (_bind$2.$tag === 1) {
              const _ok = _bind$2;
              _ok._0;
            } else {
              return _bind$2;
            }
          } else {
            _tmp = i + 1 | 0;
            continue;
          }
        }
      }
    } else {
      return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
    }
    continue;
  }
  return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(buf.val);
}
function _M0MPC14json12ParseContext11lex__string(ctx) {
  const string_start = ctx.offset;
  const end = ctx.end_offset;
  let _tmp = string_start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      const _bind = ctx.input;
      const c = _bind.str.charCodeAt(_bind.start + i | 0);
      if (c === 34) {
        ctx.offset = i + 1 | 0;
        const _p = ctx.input;
        const base = _p.start;
        const _p$2 = ctx.input;
        return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(_p$2.str.substring(base + string_start | 0, base + i | 0));
      } else {
        if (c === 92) {
          ctx.offset = i;
          const _bind$2 = _M0MPC14json12ParseContext17lex__string__slow(ctx, string_start);
          let _tmp$2;
          if (_bind$2.$tag === 1) {
            const _ok = _bind$2;
            _tmp$2 = _ok._0;
          } else {
            return _bind$2;
          }
          return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(_tmp$2);
        } else {
          if (c < 32) {
            ctx.offset = i + 1 | 0;
            const _bind$2 = _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, -1);
            if (_bind$2.$tag === 1) {
              const _ok = _bind$2;
              _ok._0;
            } else {
              return _bind$2;
            }
          }
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
}
function _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx) {
  if (ctx.offset < ctx.end_offset) {
    return _M0MPC14json12ParseContext21invalid__char_2einnerGORPC14json4JsonE(ctx, 0);
  } else {
    return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext16unexpected__charGsE(ctx) {
  if (ctx.offset < ctx.end_offset) {
    return _M0MPC14json12ParseContext21invalid__char_2einnerGsE(ctx, 0);
  } else {
    return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext16unexpected__charGuE(ctx) {
  if (ctx.offset < ctx.end_offset) {
    return _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, 0);
  } else {
    return new _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext17unexpected__tokenGORPC14json4JsonE(ctx) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
}
function _M0MPC14json12ParseContext17unexpected__tokenGsE(ctx) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  return _M0MPC14json12ParseContext16unexpected__charGsE(ctx);
}
function _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  return _M0MPC14json12ParseContext16unexpected__charGuE(ctx);
}
function _M0MPC14json12ParseContext10lex__value(ctx) {
  const _scanner_data_283 = ctx.input;
  const _scanner_data_start_284 = _scanner_data_283.start;
  const _scan_cursor_318 = ctx.offset;
  if (_scan_cursor_318 >>> 0 > (_scanner_data_283.end - _scanner_data_283.start | 0) >>> 0) {
    $panic("lexscan: cursor is out of range");
  }
  let _cursor_280 = _scanner_data_start_284 + _scan_cursor_318 | 0;
  const _input_end_282 = _scanner_data_start_284 + (_scanner_data_283.end - _scanner_data_283.start | 0) | 0;
  const _start_281 = _cursor_280;
  let _accept_state_285 = -1;
  let _match_end_286 = -1;
  let _match_tag_saver_0_287 = -1;
  let _tag_0_300 = -1;
  let _labelled_block_result;
  _L: {
    let _labelled_block_result$2;
    _L$2: {
      let _labelled_block_result$3;
      _L$3: {
        let _labelled_block_result$4;
        _L$4: {
          let _labelled_block_result$5;
          _L$5: {
            let _labelled_block_result$6;
            _L$6: {
              let _labelled_block_result$7;
              _L$7: {
                let _labelled_block_result$8;
                _L$8: {
                  let _labelled_block_result$9;
                  _L$9: {
                    let _labelled_block_result$10;
                    _L$10: {
                      let _labelled_block_result$11;
                      _L$11: {
                        let _labelled_block_result$12;
                        _L$12: {
                          _tag_0_300 = _cursor_280;
                          if (_cursor_280 < _input_end_282) {
                            let _labelled_block_result$13;
                            _L$13: {
                              const _next_char_304 = _scanner_data_283.str.charCodeAt(_cursor_280);
                              _cursor_280 = _cursor_280 + 1 | 0;
                              if (_next_char_304 < 58) {
                                if (_next_char_304 < 33) {
                                  if (_next_char_304 < 13) {
                                    if (_next_char_304 >= 9 && _next_char_304 <= 10) {
                                      _labelled_block_result$13 = undefined;
                                      break _L$13;
                                    } else {
                                      _labelled_block_result = undefined;
                                      break _L;
                                    }
                                  } else {
                                    if (_next_char_304 > 13) {
                                      if (_next_char_304 < 32) {
                                        _labelled_block_result = undefined;
                                        break _L;
                                      } else {
                                        _labelled_block_result$13 = undefined;
                                        break _L$13;
                                      }
                                    } else {
                                      _labelled_block_result$13 = undefined;
                                      break _L$13;
                                    }
                                  }
                                } else {
                                  if (_next_char_304 > 33) {
                                    if (_next_char_304 < 46) {
                                      if (_next_char_304 < 35) {
                                        _labelled_block_result$10 = undefined;
                                        break _L$10;
                                      } else {
                                        if (_next_char_304 > 44) {
                                          _labelled_block_result$12 = undefined;
                                          break _L$12;
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      }
                                    } else {
                                      if (_next_char_304 > 47) {
                                        if (_next_char_304 < 49) {
                                          _labelled_block_result$9 = undefined;
                                          break _L$9;
                                        } else {
                                          _labelled_block_result$11 = undefined;
                                          break _L$11;
                                        }
                                      } else {
                                        _labelled_block_result = undefined;
                                        break _L;
                                      }
                                    }
                                  } else {
                                    _labelled_block_result = undefined;
                                    break _L;
                                  }
                                }
                              } else {
                                if (_next_char_304 > 90) {
                                  if (_next_char_304 < 116) {
                                    if (_next_char_304 < 103) {
                                      if (_next_char_304 < 92) {
                                        _labelled_block_result$3 = undefined;
                                        break _L$3;
                                      } else {
                                        if (_next_char_304 > 101) {
                                          _labelled_block_result$2 = undefined;
                                          break _L$2;
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      }
                                    } else {
                                      if (_next_char_304 > 109) {
                                        if (_next_char_304 < 111) {
                                          _labelled_block_result$4 = undefined;
                                          break _L$4;
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      } else {
                                        _labelled_block_result = undefined;
                                        break _L;
                                      }
                                    }
                                  } else {
                                    if (_next_char_304 > 116) {
                                      if (_next_char_304 < 124) {
                                        if (_next_char_304 < 123) {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        } else {
                                          _labelled_block_result$3 = undefined;
                                          break _L$3;
                                        }
                                      } else {
                                        if (_next_char_304 > 56319) {
                                          if (_next_char_304 < 57344) {
                                            _accept_state_285 = 0;
                                            _match_end_286 = _cursor_280;
                                            _labelled_block_result = undefined;
                                            break _L;
                                          } else {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          }
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      }
                                    } else {
                                      _labelled_block_result$7 = undefined;
                                      break _L$7;
                                    }
                                  }
                                } else {
                                  _labelled_block_result = undefined;
                                  break _L;
                                }
                              }
                            }
                            while (true) {
                              _tag_0_300 = _cursor_280;
                              if (_cursor_280 < _input_end_282) {
                                let _labelled_block_result$14;
                                _L$14: {
                                  const _next_char_302 = _scanner_data_283.str.charCodeAt(_cursor_280);
                                  _cursor_280 = _cursor_280 + 1 | 0;
                                  if (_next_char_302 < 49) {
                                    if (_next_char_302 < 33) {
                                      if (_next_char_302 < 13) {
                                        if (_next_char_302 >= 9 && _next_char_302 <= 10) {
                                          _labelled_block_result$14 = undefined;
                                          break _L$14;
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      } else {
                                        if (_next_char_302 > 13) {
                                          if (_next_char_302 < 32) {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          } else {
                                            _labelled_block_result$14 = undefined;
                                            break _L$14;
                                          }
                                        } else {
                                          _labelled_block_result$14 = undefined;
                                          break _L$14;
                                        }
                                      }
                                    } else {
                                      if (_next_char_302 > 33) {
                                        if (_next_char_302 < 45) {
                                          if (_next_char_302 < 35) {
                                            _labelled_block_result$10 = undefined;
                                            break _L$10;
                                          } else {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          }
                                        } else {
                                          if (_next_char_302 > 45) {
                                            if (_next_char_302 < 48) {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            } else {
                                              _labelled_block_result$9 = undefined;
                                              break _L$9;
                                            }
                                          } else {
                                            _labelled_block_result$12 = undefined;
                                            break _L$12;
                                          }
                                        }
                                      } else {
                                        _labelled_block_result = undefined;
                                        break _L;
                                      }
                                    }
                                  } else {
                                    if (_next_char_302 > 57) {
                                      if (_next_char_302 < 110) {
                                        if (_next_char_302 < 92) {
                                          if (_next_char_302 < 91) {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          } else {
                                            _labelled_block_result$3 = undefined;
                                            break _L$3;
                                          }
                                        } else {
                                          if (_next_char_302 > 101) {
                                            if (_next_char_302 < 103) {
                                              _labelled_block_result$2 = undefined;
                                              break _L$2;
                                            } else {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            }
                                          } else {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          }
                                        }
                                      } else {
                                        if (_next_char_302 > 110) {
                                          if (_next_char_302 < 117) {
                                            if (_next_char_302 < 116) {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            } else {
                                              _labelled_block_result$7 = undefined;
                                              break _L$7;
                                            }
                                          } else {
                                            if (_next_char_302 > 122) {
                                              if (_next_char_302 < 124) {
                                                _labelled_block_result$3 = undefined;
                                                break _L$3;
                                              } else {
                                                _labelled_block_result = undefined;
                                                break _L;
                                              }
                                            } else {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            }
                                          }
                                        } else {
                                          _labelled_block_result$4 = undefined;
                                          break _L$4;
                                        }
                                      }
                                    } else {
                                      _labelled_block_result$11 = undefined;
                                      break _L$11;
                                    }
                                  }
                                }
                                continue;
                              } else {
                                _labelled_block_result = undefined;
                                break _L;
                              }
                            }
                          } else {
                            _labelled_block_result = undefined;
                            break _L;
                          }
                        }
                        _accept_state_285 = 1;
                        _match_end_286 = _cursor_280;
                        if (_cursor_280 < _input_end_282) {
                          const _next_char_306 = _scanner_data_283.str.charCodeAt(_cursor_280);
                          _cursor_280 = _cursor_280 + 1 | 0;
                          if (_next_char_306 < 49) {
                            if (_next_char_306 < 48) {
                              _labelled_block_result = undefined;
                              break _L;
                            } else {
                              _labelled_block_result$9 = undefined;
                              break _L$9;
                            }
                          } else {
                            if (_next_char_306 > 57) {
                              _labelled_block_result = undefined;
                              break _L;
                            } else {
                              _labelled_block_result$11 = undefined;
                              break _L$11;
                            }
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L;
                        }
                      }
                      while (true) {
                        _match_tag_saver_0_287 = _tag_0_300;
                        _accept_state_285 = 2;
                        _match_end_286 = _cursor_280;
                        if (_cursor_280 < _input_end_282) {
                          const _next_char_308 = _scanner_data_283.str.charCodeAt(_cursor_280);
                          _cursor_280 = _cursor_280 + 1 | 0;
                          if (_next_char_308 < 58) {
                            if (_next_char_308 < 47) {
                              if (_next_char_308 < 46) {
                                _labelled_block_result = undefined;
                                break _L;
                              } else {
                                _labelled_block_result$8 = undefined;
                                break _L$8;
                              }
                            } else {
                              if (_next_char_308 > 47) {
                                continue;
                              } else {
                                _labelled_block_result = undefined;
                                break _L;
                              }
                            }
                          } else {
                            if (_next_char_308 > 68) {
                              if (_next_char_308 < 101) {
                                if (_next_char_308 < 70) {
                                  _labelled_block_result$6 = undefined;
                                  break _L$6;
                                } else {
                                  _labelled_block_result = undefined;
                                  break _L;
                                }
                              } else {
                                if (_next_char_308 > 101) {
                                  _labelled_block_result = undefined;
                                  break _L;
                                } else {
                                  _labelled_block_result$6 = undefined;
                                  break _L$6;
                                }
                              }
                            } else {
                              _labelled_block_result = undefined;
                              break _L;
                            }
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L;
                        }
                      }
                    }
                    _accept_state_285 = 3;
                    _match_end_286 = _cursor_280;
                    _labelled_block_result = undefined;
                    break _L;
                  }
                  _match_tag_saver_0_287 = _tag_0_300;
                  _accept_state_285 = 2;
                  _match_end_286 = _cursor_280;
                  if (_cursor_280 < _input_end_282) {
                    const _next_char_309 = _scanner_data_283.str.charCodeAt(_cursor_280);
                    _cursor_280 = _cursor_280 + 1 | 0;
                    if (_next_char_309 < 69) {
                      if (_next_char_309 === 46) {
                        _labelled_block_result$8 = undefined;
                        break _L$8;
                      } else {
                        _labelled_block_result = undefined;
                        break _L;
                      }
                    } else {
                      if (_next_char_309 > 69) {
                        if (_next_char_309 === 101) {
                          _labelled_block_result$6 = undefined;
                          break _L$6;
                        } else {
                          _labelled_block_result = undefined;
                          break _L;
                        }
                      } else {
                        _labelled_block_result$6 = undefined;
                        break _L$6;
                      }
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                }
                _accept_state_285 = 4;
                _match_end_286 = _cursor_280;
                if (_cursor_280 < _input_end_282) {
                  const _next_char_312 = _scanner_data_283.str.charCodeAt(_cursor_280);
                  _cursor_280 = _cursor_280 + 1 | 0;
                  if (_next_char_312 >= 48 && _next_char_312 <= 57) {
                    while (true) {
                      _match_tag_saver_0_287 = _tag_0_300;
                      _accept_state_285 = 2;
                      _match_end_286 = _cursor_280;
                      if (_cursor_280 < _input_end_282) {
                        const _next_char_311 = _scanner_data_283.str.charCodeAt(_cursor_280);
                        _cursor_280 = _cursor_280 + 1 | 0;
                        if (_next_char_311 < 69) {
                          if (_next_char_311 >= 48 && _next_char_311 <= 57) {
                            continue;
                          } else {
                            _labelled_block_result = undefined;
                            break _L;
                          }
                        } else {
                          if (_next_char_311 > 69) {
                            if (_next_char_311 === 101) {
                              _labelled_block_result$6 = undefined;
                              break _L$6;
                            } else {
                              _labelled_block_result = undefined;
                              break _L;
                            }
                          } else {
                            _labelled_block_result$6 = undefined;
                            break _L$6;
                          }
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L;
                      }
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              }
              _accept_state_285 = 5;
              _match_end_286 = _cursor_280;
              if (_cursor_280 < _input_end_282) {
                if (_scanner_data_283.str.charCodeAt(_cursor_280) === 114) {
                  _cursor_280 = _cursor_280 + 1 | 0;
                  _accept_state_285 = 5;
                  _match_end_286 = _cursor_280;
                  if (_cursor_280 < _input_end_282) {
                    if (_scanner_data_283.str.charCodeAt(_cursor_280) === 117) {
                      _cursor_280 = _cursor_280 + 1 | 0;
                      _accept_state_285 = 5;
                      _match_end_286 = _cursor_280;
                      if (_cursor_280 < _input_end_282) {
                        if (_scanner_data_283.str.charCodeAt(_cursor_280) === 101) {
                          _cursor_280 = _cursor_280 + 1 | 0;
                          _accept_state_285 = 6;
                          _match_end_286 = _cursor_280;
                          _labelled_block_result = undefined;
                          break _L;
                        } else {
                          _labelled_block_result = undefined;
                          break _L;
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L;
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L;
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            }
            _accept_state_285 = 7;
            _match_end_286 = _cursor_280;
            if (_cursor_280 < _input_end_282) {
              let _labelled_block_result$7;
              _L$7: {
                const _next_char_314 = _scanner_data_283.str.charCodeAt(_cursor_280);
                _cursor_280 = _cursor_280 + 1 | 0;
                if (_next_char_314 < 45) {
                  if (_next_char_314 === 43) {
                    _labelled_block_result$7 = undefined;
                    break _L$7;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  if (_next_char_314 > 45) {
                    if (_next_char_314 >= 48 && _next_char_314 <= 57) {
                      _labelled_block_result$5 = undefined;
                      break _L$5;
                    } else {
                      _labelled_block_result = undefined;
                      break _L;
                    }
                  } else {
                    _labelled_block_result$7 = undefined;
                    break _L$7;
                  }
                }
              }
              _accept_state_285 = 7;
              _match_end_286 = _cursor_280;
              if (_cursor_280 < _input_end_282) {
                const _next_char_313 = _scanner_data_283.str.charCodeAt(_cursor_280);
                _cursor_280 = _cursor_280 + 1 | 0;
                if (_next_char_313 >= 48 && _next_char_313 <= 57) {
                  _labelled_block_result$5 = undefined;
                  break _L$5;
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          }
          while (true) {
            _match_tag_saver_0_287 = _tag_0_300;
            _accept_state_285 = 2;
            _match_end_286 = _cursor_280;
            if (_cursor_280 < _input_end_282) {
              const _next_char_317 = _scanner_data_283.str.charCodeAt(_cursor_280);
              _cursor_280 = _cursor_280 + 1 | 0;
              if (_next_char_317 >= 48 && _next_char_317 <= 57) {
                continue;
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          }
        }
        _accept_state_285 = 5;
        _match_end_286 = _cursor_280;
        if (_cursor_280 < _input_end_282) {
          if (_scanner_data_283.str.charCodeAt(_cursor_280) === 117) {
            _cursor_280 = _cursor_280 + 1 | 0;
            _accept_state_285 = 5;
            _match_end_286 = _cursor_280;
            if (_cursor_280 < _input_end_282) {
              if (_scanner_data_283.str.charCodeAt(_cursor_280) === 108) {
                _cursor_280 = _cursor_280 + 1 | 0;
                _accept_state_285 = 5;
                _match_end_286 = _cursor_280;
                if (_cursor_280 < _input_end_282) {
                  if (_scanner_data_283.str.charCodeAt(_cursor_280) === 108) {
                    _cursor_280 = _cursor_280 + 1 | 0;
                    _accept_state_285 = 8;
                    _match_end_286 = _cursor_280;
                    _labelled_block_result = undefined;
                    break _L;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          } else {
            _labelled_block_result = undefined;
            break _L;
          }
        } else {
          _labelled_block_result = undefined;
          break _L;
        }
      }
      _accept_state_285 = 9;
      _match_end_286 = _cursor_280;
      _labelled_block_result = undefined;
      break _L;
    }
    _accept_state_285 = 5;
    _match_end_286 = _cursor_280;
    if (_cursor_280 < _input_end_282) {
      if (_scanner_data_283.str.charCodeAt(_cursor_280) === 97) {
        _cursor_280 = _cursor_280 + 1 | 0;
        _accept_state_285 = 5;
        _match_end_286 = _cursor_280;
        if (_cursor_280 < _input_end_282) {
          if (_scanner_data_283.str.charCodeAt(_cursor_280) === 108) {
            _cursor_280 = _cursor_280 + 1 | 0;
            _accept_state_285 = 5;
            _match_end_286 = _cursor_280;
            if (_cursor_280 < _input_end_282) {
              if (_scanner_data_283.str.charCodeAt(_cursor_280) === 115) {
                _cursor_280 = _cursor_280 + 1 | 0;
                _accept_state_285 = 5;
                _match_end_286 = _cursor_280;
                if (_cursor_280 < _input_end_282) {
                  if (_scanner_data_283.str.charCodeAt(_cursor_280) === 101) {
                    _cursor_280 = _cursor_280 + 1 | 0;
                    _accept_state_285 = 10;
                    _match_end_286 = _cursor_280;
                    _labelled_block_result = undefined;
                    break _L;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          } else {
            _labelled_block_result = undefined;
            break _L;
          }
        } else {
          _labelled_block_result = undefined;
          break _L;
        }
      } else {
        _labelled_block_result = undefined;
        break _L;
      }
    } else {
      _labelled_block_result = undefined;
      break _L;
    }
  }
  const _bind = _accept_state_285;
  switch (_bind) {
    case 9: {
      const _p = _match_end_286 - _scanner_data_start_284 | 0;
      ctx.offset = _p;
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(undefined);
    }
    case 3: {
      const _p$2 = _match_end_286 - _scanner_data_start_284 | 0;
      ctx.offset = _p$2;
      const _bind$2 = _M0MPC14json12ParseContext11lex__string(ctx);
      let _p$3;
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _p$3 = _ok._0;
      } else {
        return _bind$2;
      }
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(new _M0DTPC14json4Json6String(_p$3));
    }
    case 2: {
      const num_start = _match_tag_saver_0_287;
      const num_end = _match_end_286;
      const _p$4 = _match_end_286 - _scanner_data_start_284 | 0;
      ctx.offset = _p$4;
      const num_end$2 = ctx.offset;
      const _bind$3 = _M0MPC14json12ParseContext16lex__number__end(ctx, num_end$2 - (num_end - num_start | 0) | 0, num_end$2);
      const _n = _bind$3.value;
      const _repr = _bind$3.repr;
      const repr = _M0MPC16option6Option3mapGRPC16string10StringViewsE(_repr, (repr$2) => _M0MPC16string10StringView9to__owned(repr$2));
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(new _M0DTPC14json4Json6Number(_n, repr));
    }
    case 8: {
      const _p$5 = _match_end_286 - _scanner_data_start_284 | 0;
      ctx.offset = _p$5;
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(_M0FPC14json4null);
    }
    case 6: {
      const _p$6 = _match_end_286 - _scanner_data_start_284 | 0;
      ctx.offset = _p$6;
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(_M0DTPC14json4Json4True__);
    }
    case 10: {
      const _p$7 = _match_end_286 - _scanner_data_start_284 | 0;
      ctx.offset = _p$7;
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(_M0DTPC14json4Json5False__);
    }
    case 1: {
      const _p$8 = _match_end_286 - _scanner_data_start_284 | 0;
      ctx.offset = _p$8;
      return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
    }
    case 4: {
      const _p$9 = _match_end_286 - _scanner_data_start_284 | 0;
      ctx.offset = _p$9;
      return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
    }
    case 7: {
      const _p$10 = _match_end_286 - _scanner_data_start_284 | 0;
      ctx.offset = _p$10;
      return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
    }
    case 5: {
      const _p$11 = _match_end_286 - _scanner_data_start_284 | 0;
      ctx.offset = _p$11;
      return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
    }
    case 0: {
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok($panic("lexscan: cursor is inside a surrogate pair"));
    }
    default: {
      const _p$12 = _start_281 - _scanner_data_start_284 | 0;
      ctx.offset = _p$12;
      return _M0MPC14json12ParseContext17unexpected__tokenGORPC14json4JsonE(ctx);
    }
  }
}
function _M0MPC14json12ParseContext12make_2einner(input, reject_duplicate_keys, preserve_number_repr) {
  return new _M0TPC14json12ParseContext(0, input, input.end - input.start | 0, reject_duplicate_keys, preserve_number_repr);
}
function _M0MPC14json12ParseContext26lex__empty__container__end(ctx, close) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  let _tmp;
  if (ctx.offset < ctx.end_offset) {
    const _bind = ctx.input;
    _tmp = _bind.str.charCodeAt(_bind.start + ctx.offset | 0) === close;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    ctx.offset = ctx.offset + 1 | 0;
    return true;
  } else {
    return false;
  }
}
function _M0MPC14json12ParseContext19lex__property__name(ctx, map) {
  const _scanner_data_536 = ctx.input;
  const _scanner_data_start_537 = _scanner_data_536.start;
  const _scan_cursor_547 = ctx.offset;
  if (_scan_cursor_547 >>> 0 > (_scanner_data_536.end - _scanner_data_536.start | 0) >>> 0) {
    $panic("lexscan: cursor is out of range");
  }
  let _cursor_533 = _scanner_data_start_537 + _scan_cursor_547 | 0;
  const _input_end_535 = _scanner_data_start_537 + (_scanner_data_536.end - _scanner_data_536.start | 0) | 0;
  const _start_534 = _cursor_533;
  let _accept_state_538 = -1;
  let _match_end_539 = -1;
  let _labelled_block_result;
  _L: {
    let _labelled_block_result$2;
    _L$2: {
      if (_cursor_533 < _input_end_535) {
        let _labelled_block_result$3;
        _L$3: {
          const _next_char_545 = _scanner_data_536.str.charCodeAt(_cursor_533);
          _cursor_533 = _cursor_533 + 1 | 0;
          if (_next_char_545 < 32) {
            if (_next_char_545 < 11) {
              if (_next_char_545 < 9) {
                _labelled_block_result = undefined;
                break _L;
              } else {
                _labelled_block_result$3 = undefined;
                break _L$3;
              }
            } else {
              if (_next_char_545 > 12) {
                if (_next_char_545 < 14) {
                  _labelled_block_result$3 = undefined;
                  break _L$3;
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            }
          } else {
            if (_next_char_545 > 32) {
              if (_next_char_545 < 35) {
                if (_next_char_545 < 34) {
                  _labelled_block_result = undefined;
                  break _L;
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                }
              } else {
                if (_next_char_545 > 56319) {
                  if (_next_char_545 < 57344) {
                    _accept_state_538 = 0;
                    _match_end_539 = _cursor_533;
                    _labelled_block_result = undefined;
                    break _L;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              }
            } else {
              _labelled_block_result$3 = undefined;
              break _L$3;
            }
          }
        }
        while (true) {
          if (_cursor_533 < _input_end_535) {
            let _labelled_block_result$4;
            _L$4: {
              const _next_char_543 = _scanner_data_536.str.charCodeAt(_cursor_533);
              _cursor_533 = _cursor_533 + 1 | 0;
              if (_next_char_543 < 14) {
                if (_next_char_543 < 11) {
                  if (_next_char_543 < 9) {
                    _labelled_block_result = undefined;
                    break _L;
                  } else {
                    _labelled_block_result$4 = undefined;
                    break _L$4;
                  }
                } else {
                  if (_next_char_543 > 12) {
                    _labelled_block_result$4 = undefined;
                    break _L$4;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                }
              } else {
                if (_next_char_543 > 31) {
                  if (_next_char_543 < 34) {
                    if (_next_char_543 < 33) {
                      _labelled_block_result$4 = undefined;
                      break _L$4;
                    } else {
                      _labelled_block_result = undefined;
                      break _L;
                    }
                  } else {
                    if (_next_char_543 > 34) {
                      _labelled_block_result = undefined;
                      break _L;
                    } else {
                      _labelled_block_result$2 = undefined;
                      break _L$2;
                    }
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              }
            }
            continue;
          } else {
            _labelled_block_result = undefined;
            break _L;
          }
        }
      } else {
        _labelled_block_result = undefined;
        break _L;
      }
    }
    _accept_state_538 = 1;
    _match_end_539 = _cursor_533;
    _labelled_block_result = undefined;
    break _L;
  }
  const _bind = _accept_state_538;
  switch (_bind) {
    case 1: {
      const _p = _match_end_539 - _scanner_data_start_537 | 0;
      ctx.offset = _p;
      break;
    }
    case 0: {
      $panic("lexscan: cursor is inside a surrogate pair");
      break;
    }
    default: {
      const _p$2 = _start_534 - _scanner_data_start_537 | 0;
      ctx.offset = _p$2;
      const _bind$2 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _ok._0;
      } else {
        return _bind$2;
      }
    }
  }
  const offset = ctx.offset - 1 | 0;
  const _bind$3 = _M0MPC14json12ParseContext11lex__string(ctx);
  let name;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    name = _ok._0;
  } else {
    return _bind$3;
  }
  if (ctx.reject_duplicate_keys && _M0MPB3Map8containsGsRPC14json4JsonE(map, name)) {
    return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error53moonbitlang_2fcore_2fjson_2eParseError_2eDuplicateKey(_M0FPC14json20offset__to__position(ctx.input, offset), name));
  }
  const _scanner_data_570 = ctx.input;
  const _scanner_data_start_571 = _scanner_data_570.start;
  const _scan_cursor_581 = ctx.offset;
  if (_scan_cursor_581 >>> 0 > (_scanner_data_570.end - _scanner_data_570.start | 0) >>> 0) {
    $panic("lexscan: cursor is out of range");
  }
  let _cursor_567 = _scanner_data_start_571 + _scan_cursor_581 | 0;
  const _input_end_569 = _scanner_data_start_571 + (_scanner_data_570.end - _scanner_data_570.start | 0) | 0;
  const _start_568 = _cursor_567;
  let _accept_state_572 = -1;
  let _match_end_573 = -1;
  let _labelled_block_result$2;
  _L$2: {
    let _labelled_block_result$3;
    _L$3: {
      if (_cursor_567 < _input_end_569) {
        let _labelled_block_result$4;
        _L$4: {
          const _next_char_579 = _scanner_data_570.str.charCodeAt(_cursor_567);
          _cursor_567 = _cursor_567 + 1 | 0;
          if (_next_char_579 < 32) {
            if (_next_char_579 < 11) {
              if (_next_char_579 < 9) {
                _labelled_block_result$2 = undefined;
                break _L$2;
              } else {
                _labelled_block_result$4 = undefined;
                break _L$4;
              }
            } else {
              if (_next_char_579 > 12) {
                if (_next_char_579 < 14) {
                  _labelled_block_result$4 = undefined;
                  break _L$4;
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result$2 = undefined;
                break _L$2;
              }
            }
          } else {
            if (_next_char_579 > 32) {
              if (_next_char_579 < 59) {
                if (_next_char_579 < 58) {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$3 = undefined;
                  break _L$3;
                }
              } else {
                if (_next_char_579 > 56319) {
                  if (_next_char_579 < 57344) {
                    _accept_state_572 = 0;
                    _match_end_573 = _cursor_567;
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                }
              }
            } else {
              _labelled_block_result$4 = undefined;
              break _L$4;
            }
          }
        }
        while (true) {
          if (_cursor_567 < _input_end_569) {
            let _labelled_block_result$5;
            _L$5: {
              const _next_char_577 = _scanner_data_570.str.charCodeAt(_cursor_567);
              _cursor_567 = _cursor_567 + 1 | 0;
              if (_next_char_577 < 14) {
                if (_next_char_577 < 11) {
                  if (_next_char_577 < 9) {
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result$5 = undefined;
                    break _L$5;
                  }
                } else {
                  if (_next_char_577 > 12) {
                    _labelled_block_result$5 = undefined;
                    break _L$5;
                  } else {
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  }
                }
              } else {
                if (_next_char_577 > 31) {
                  if (_next_char_577 < 58) {
                    if (_next_char_577 < 33) {
                      _labelled_block_result$5 = undefined;
                      break _L$5;
                    } else {
                      _labelled_block_result$2 = undefined;
                      break _L$2;
                    }
                  } else {
                    if (_next_char_577 > 58) {
                      _labelled_block_result$2 = undefined;
                      break _L$2;
                    } else {
                      _labelled_block_result$3 = undefined;
                      break _L$3;
                    }
                  }
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                }
              }
            }
            continue;
          } else {
            _labelled_block_result$2 = undefined;
            break _L$2;
          }
        }
      } else {
        _labelled_block_result$2 = undefined;
        break _L$2;
      }
    }
    _accept_state_572 = 1;
    _match_end_573 = _cursor_567;
    _labelled_block_result$2 = undefined;
    break _L$2;
  }
  const _bind$4 = _accept_state_572;
  switch (_bind$4) {
    case 1: {
      const _p$3 = _match_end_573 - _scanner_data_start_571 | 0;
      ctx.offset = _p$3;
      return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(name);
    }
    case 0: {
      return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok($panic("lexscan: cursor is inside a surrogate pair"));
    }
    default: {
      const _p$4 = _start_568 - _scanner_data_start_571 | 0;
      ctx.offset = _p$4;
      return _M0MPC14json12ParseContext17unexpected__tokenGsE(ctx);
    }
  }
}
function _M0MPC14json12ParseContext16parse__container(ctx, remaining_available_depth) {
  const _bind = ctx.input;
  if (_bind.str.charCodeAt(_bind.start + (ctx.offset - 1 | 0) | 0) === 123) {
    return _M0MPC14json12ParseContext13parse__object(ctx, remaining_available_depth);
  } else {
    return _M0MPC14json12ParseContext12parse__array(ctx, remaining_available_depth);
  }
}
function _M0MPC14json12ParseContext12parse__array(ctx, remaining_available_depth) {
  if (remaining_available_depth <= 0) {
    return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE3Err(_M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eDepthLimitExceeded__);
  }
  const child_remaining_available_depth = remaining_available_depth - 1 | 0;
  const vec = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
  if (_M0MPC14json12ParseContext26lex__empty__container__end(ctx, 93)) {
    return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(new _M0DTPC14json4Json5Array(vec));
  }
  let _tmp;
  _L: while (true) {
    const _bind = _M0MPC14json12ParseContext10lex__value(ctx);
    let _bind$2;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _bind$2 = _ok._0;
    } else {
      return _bind;
    }
    let value;
    if (_bind$2 === undefined) {
      const _bind$3 = _M0MPC14json12ParseContext16parse__container(ctx, child_remaining_available_depth);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        value = _ok._0;
      } else {
        return _bind$3;
      }
    } else {
      const _Some = _bind$2;
      value = _Some;
    }
    _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(vec, value);
    const _scanner_data_500 = ctx.input;
    const _scanner_data_start_501 = _scanner_data_500.start;
    const _scan_cursor_512 = ctx.offset;
    if (_scan_cursor_512 >>> 0 > (_scanner_data_500.end - _scanner_data_500.start | 0) >>> 0) {
      $panic("lexscan: cursor is out of range");
    }
    let _cursor_497 = _scanner_data_start_501 + _scan_cursor_512 | 0;
    const _input_end_499 = _scanner_data_start_501 + (_scanner_data_500.end - _scanner_data_500.start | 0) | 0;
    const _start_498 = _cursor_497;
    let _accept_state_502 = -1;
    let _match_end_503 = -1;
    let _labelled_block_result;
    _L$2: {
      let _labelled_block_result$2;
      _L$3: {
        let _labelled_block_result$3;
        _L$4: {
          if (_cursor_497 < _input_end_499) {
            let _labelled_block_result$4;
            _L$5: {
              const _next_char_510 = _scanner_data_500.str.charCodeAt(_cursor_497);
              _cursor_497 = _cursor_497 + 1 | 0;
              if (_next_char_510 < 33) {
                if (_next_char_510 < 13) {
                  if (_next_char_510 >= 9 && _next_char_510 <= 10) {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  if (_next_char_510 > 13) {
                    if (_next_char_510 < 32) {
                      _labelled_block_result = undefined;
                      break _L$2;
                    } else {
                      _labelled_block_result$4 = undefined;
                      break _L$5;
                    }
                  } else {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  }
                }
              } else {
                if (_next_char_510 > 43) {
                  if (_next_char_510 < 94) {
                    if (_next_char_510 < 45) {
                      _labelled_block_result$2 = undefined;
                      break _L$3;
                    } else {
                      if (_next_char_510 > 92) {
                        _labelled_block_result$3 = undefined;
                        break _L$4;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    }
                  } else {
                    if (_next_char_510 > 56319) {
                      if (_next_char_510 < 57344) {
                        _accept_state_502 = 0;
                        _match_end_503 = _cursor_497;
                        _labelled_block_result = undefined;
                        break _L$2;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            while (true) {
              if (_cursor_497 < _input_end_499) {
                let _labelled_block_result$5;
                _L$6: {
                  const _next_char_508 = _scanner_data_500.str.charCodeAt(_cursor_497);
                  _cursor_497 = _cursor_497 + 1 | 0;
                  if (_next_char_508 < 32) {
                    if (_next_char_508 < 11) {
                      if (_next_char_508 < 9) {
                        _labelled_block_result = undefined;
                        break _L$2;
                      } else {
                        _labelled_block_result$5 = undefined;
                        break _L$6;
                      }
                    } else {
                      if (_next_char_508 > 12) {
                        if (_next_char_508 < 14) {
                          _labelled_block_result$5 = undefined;
                          break _L$6;
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    }
                  } else {
                    if (_next_char_508 > 32) {
                      if (_next_char_508 < 45) {
                        if (_next_char_508 < 44) {
                          _labelled_block_result = undefined;
                          break _L$2;
                        } else {
                          _labelled_block_result$2 = undefined;
                          break _L$3;
                        }
                      } else {
                        if (_next_char_508 > 92) {
                          if (_next_char_508 < 94) {
                            _labelled_block_result$3 = undefined;
                            break _L$4;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      }
                    } else {
                      _labelled_block_result$5 = undefined;
                      break _L$6;
                    }
                  }
                }
                continue;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        }
        _accept_state_502 = 1;
        _match_end_503 = _cursor_497;
        _labelled_block_result = undefined;
        break _L$2;
      }
      _accept_state_502 = 2;
      _match_end_503 = _cursor_497;
      _labelled_block_result = undefined;
      break _L$2;
    }
    const _bind$3 = _accept_state_502;
    switch (_bind$3) {
      case 2: {
        const _p = _match_end_503 - _scanner_data_start_501 | 0;
        ctx.offset = _p;
        continue _L;
      }
      case 1: {
        const _p$2 = _match_end_503 - _scanner_data_start_501 | 0;
        ctx.offset = _p$2;
        _tmp = new _M0DTPC14json4Json5Array(vec);
        break _L;
      }
      case 0: {
        $panic("lexscan: cursor is inside a surrogate pair");
        break;
      }
      default: {
        const _p$3 = _start_498 - _scanner_data_start_501 | 0;
        ctx.offset = _p$3;
        const _bind$4 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
      }
    }
    continue;
  }
  return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
}
function _M0MPC14json12ParseContext13parse__object(ctx, remaining_available_depth) {
  if (remaining_available_depth <= 0) {
    return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE3Err(_M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eDepthLimitExceeded__);
  }
  const child_remaining_available_depth = remaining_available_depth - 1 | 0;
  const _bind = [];
  const map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  if (_M0MPC14json12ParseContext26lex__empty__container__end(ctx, 125)) {
    return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(new _M0DTPC14json4Json6Object(map));
  }
  let _tmp;
  _L: while (true) {
    const _bind$2 = _M0MPC14json12ParseContext19lex__property__name(ctx, map);
    let name;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      name = _ok._0;
    } else {
      return _bind$2;
    }
    const _bind$3 = _M0MPC14json12ParseContext10lex__value(ctx);
    let _bind$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _bind$4 = _ok._0;
    } else {
      return _bind$3;
    }
    let _tmp$2;
    if (_bind$4 === undefined) {
      const _bind$5 = _M0MPC14json12ParseContext16parse__container(ctx, child_remaining_available_depth);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$2 = _ok._0;
      } else {
        return _bind$5;
      }
    } else {
      const _Some = _bind$4;
      _tmp$2 = _Some;
    }
    _M0MPB3Map3setGsRPC14json4JsonE(map, name, _tmp$2);
    const _scanner_data_608 = ctx.input;
    const _scanner_data_start_609 = _scanner_data_608.start;
    const _scan_cursor_620 = ctx.offset;
    if (_scan_cursor_620 >>> 0 > (_scanner_data_608.end - _scanner_data_608.start | 0) >>> 0) {
      $panic("lexscan: cursor is out of range");
    }
    let _cursor_605 = _scanner_data_start_609 + _scan_cursor_620 | 0;
    const _input_end_607 = _scanner_data_start_609 + (_scanner_data_608.end - _scanner_data_608.start | 0) | 0;
    const _start_606 = _cursor_605;
    let _accept_state_610 = -1;
    let _match_end_611 = -1;
    let _labelled_block_result;
    _L$2: {
      let _labelled_block_result$2;
      _L$3: {
        let _labelled_block_result$3;
        _L$4: {
          if (_cursor_605 < _input_end_607) {
            let _labelled_block_result$4;
            _L$5: {
              const _next_char_618 = _scanner_data_608.str.charCodeAt(_cursor_605);
              _cursor_605 = _cursor_605 + 1 | 0;
              if (_next_char_618 < 33) {
                if (_next_char_618 < 13) {
                  if (_next_char_618 >= 9 && _next_char_618 <= 10) {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  if (_next_char_618 > 13) {
                    if (_next_char_618 < 32) {
                      _labelled_block_result = undefined;
                      break _L$2;
                    } else {
                      _labelled_block_result$4 = undefined;
                      break _L$5;
                    }
                  } else {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  }
                }
              } else {
                if (_next_char_618 > 43) {
                  if (_next_char_618 < 126) {
                    if (_next_char_618 < 45) {
                      _labelled_block_result$2 = undefined;
                      break _L$3;
                    } else {
                      if (_next_char_618 > 124) {
                        _labelled_block_result$3 = undefined;
                        break _L$4;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    }
                  } else {
                    if (_next_char_618 > 56319) {
                      if (_next_char_618 < 57344) {
                        _accept_state_610 = 0;
                        _match_end_611 = _cursor_605;
                        _labelled_block_result = undefined;
                        break _L$2;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            while (true) {
              if (_cursor_605 < _input_end_607) {
                let _labelled_block_result$5;
                _L$6: {
                  const _next_char_616 = _scanner_data_608.str.charCodeAt(_cursor_605);
                  _cursor_605 = _cursor_605 + 1 | 0;
                  if (_next_char_616 < 32) {
                    if (_next_char_616 < 11) {
                      if (_next_char_616 < 9) {
                        _labelled_block_result = undefined;
                        break _L$2;
                      } else {
                        _labelled_block_result$5 = undefined;
                        break _L$6;
                      }
                    } else {
                      if (_next_char_616 > 12) {
                        if (_next_char_616 < 14) {
                          _labelled_block_result$5 = undefined;
                          break _L$6;
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    }
                  } else {
                    if (_next_char_616 > 32) {
                      if (_next_char_616 < 45) {
                        if (_next_char_616 < 44) {
                          _labelled_block_result = undefined;
                          break _L$2;
                        } else {
                          _labelled_block_result$2 = undefined;
                          break _L$3;
                        }
                      } else {
                        if (_next_char_616 > 124) {
                          if (_next_char_616 < 126) {
                            _labelled_block_result$3 = undefined;
                            break _L$4;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      }
                    } else {
                      _labelled_block_result$5 = undefined;
                      break _L$6;
                    }
                  }
                }
                continue;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        }
        _accept_state_610 = 1;
        _match_end_611 = _cursor_605;
        _labelled_block_result = undefined;
        break _L$2;
      }
      _accept_state_610 = 2;
      _match_end_611 = _cursor_605;
      _labelled_block_result = undefined;
      break _L$2;
    }
    const _bind$5 = _accept_state_610;
    switch (_bind$5) {
      case 2: {
        const _p = _match_end_611 - _scanner_data_start_609 | 0;
        ctx.offset = _p;
        continue _L;
      }
      case 1: {
        const _p$2 = _match_end_611 - _scanner_data_start_609 | 0;
        ctx.offset = _p$2;
        _tmp = new _M0DTPC14json4Json6Object(map);
        break _L;
      }
      case 0: {
        $panic("lexscan: cursor is inside a surrogate pair");
        break;
      }
      default: {
        const _p$3 = _start_606 - _scanner_data_start_609 | 0;
        ctx.offset = _p$3;
        const _bind$6 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
      }
    }
    continue;
  }
  return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
}
function _M0FPC14json13parse_2einner(input, max_nesting_depth, reject_duplicate_keys, preserve_number_repr) {
  const ctx = _M0MPC14json12ParseContext12make_2einner(input, reject_duplicate_keys, preserve_number_repr);
  const _bind = _M0MPC14json12ParseContext10lex__value(ctx);
  let _bind$2;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _bind$2 = _ok._0;
  } else {
    return _bind;
  }
  let val;
  if (_bind$2 === undefined) {
    const _bind$3 = _M0MPC14json12ParseContext16parse__container(ctx, max_nesting_depth);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      val = _ok._0;
    } else {
      return _bind$3;
    }
  } else {
    const _Some = _bind$2;
    val = _Some;
  }
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  return ctx.offset >= ctx.end_offset ? new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(val) : _M0MPC14json12ParseContext21invalid__char_2einnerGsE(ctx, 0);
}
function _M0FPC14json20need__escape__scalar(str, escape_slash, start, end) {
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      const _p = str.charCodeAt(i);
      if (_p === 34 || (_p === 92 || (_p < 32 || escape_slash && _p === 47))) {
        return true;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FPC14json12need__escape(str, escape_slash) {
  return _M0FPC14json20need__escape__scalar(str, escape_slash, 0, str.length);
}
function _M0FPC14json13write__escape(buf, code) {
  switch (code) {
    case 34: {
      const _p = "\\\"";
      buf.val = `${buf.val}${_p}`;
      return;
    }
    case 92: {
      const _p$2 = "\\\\";
      buf.val = `${buf.val}${_p$2}`;
      return;
    }
    case 47: {
      const _p$3 = "\\/";
      buf.val = `${buf.val}${_p$3}`;
      return;
    }
    case 10: {
      const _p$4 = "\\n";
      buf.val = `${buf.val}${_p$4}`;
      return;
    }
    case 13: {
      const _p$5 = "\\r";
      buf.val = `${buf.val}${_p$5}`;
      return;
    }
    case 8: {
      const _p$6 = "\\b";
      buf.val = `${buf.val}${_p$6}`;
      return;
    }
    case 9: {
      const _p$7 = "\\t";
      buf.val = `${buf.val}${_p$7}`;
      return;
    }
    case 12: {
      const _p$8 = "\\f";
      buf.val = `${buf.val}${_p$8}`;
      return;
    }
    default: {
      const _p$9 = "\\u00";
      buf.val = `${buf.val}${_p$9}`;
      _M0MPB13StringBuilder13write__objectGsE(buf, _M0MPC14byte4Byte7to__hex(code & 255));
      return;
    }
  }
}
function _M0FPC14json14write__escaped(buf, str, escape_slash) {
  if (!_M0FPC14json12need__escape(str, escape_slash)) {
    buf.val = `${buf.val}${str}`;
    return undefined;
  }
  const _bind = str.length;
  let _tmp = 0;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp;
    const run_start = _tmp$2;
    if (i < _bind) {
      const code = str.charCodeAt(i);
      if (code === 34 || (code === 92 || (code < 32 || escape_slash && code === 47))) {
        _M0IPB13StringBuilderPB6Logger11write__view(buf, _M0MPC16string6String19exact__view_2einner(str, run_start, i));
        _M0FPC14json13write__escape(buf, code);
        _tmp = i + 1 | 0;
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        _tmp = i + 1 | 0;
        continue;
      }
    } else {
      _M0IPB13StringBuilderPB6Logger11write__view(buf, _M0MPC16string6String19exact__view_2einner(str, run_start, undefined));
      return;
    }
  }
}
function _M0FPC14json13write__indent(buf, cache, level, indent) {
  while (true) {
    if (cache.len <= level) {
      if (cache.len >= 1) {
        const _bind = cache.len - 1 | 0;
        const _last = cache.buf[_bind];
        _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(cache, `${_last}${_M0MPC16string6String6repeat(" ", indent)}`);
      } else {
        _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(cache, "\n");
      }
      continue;
    } else {
      break;
    }
  }
  if (level < 0 || level >= cache.len) {
    $panic();
  }
  const _p = cache.buf[level];
  buf.val = `${buf.val}${_p}`;
}
function _M0MPC14json4Json17stringify_2einner(self, escape_slash, indent, replacer) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(0);
  const indent_cache = new _M0TPB5ArrayGsE([], 0);
  const stack = new _M0TPB5ArrayGRPC14json10WriteFrameE([], 0);
  let depth = 0;
  let _tmp = self;
  _L: while (true) {
    const x = _tmp;
    if (x === undefined) {
      if (stack.len === 0) {
        break;
      } else {
        const _bind = stack.len - 1 | 0;
        const _x = stack.buf[_bind];
        if (_x.$tag === 0) {
          const _Array = _x;
          const _arr = _Array._0;
          const _i = _Array._1;
          if (_i < _arr.len) {
            if (_i < 0 || _i >= _arr.len) {
              $panic();
            }
            const element = _arr.buf[_i];
            _Array._1 = _i + 1 | 0;
            if (_i > 0) {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
              if (indent > 0) {
                _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
              }
            }
            _tmp = element;
            continue;
          } else {
            depth = depth - 1 | 0;
            _M0MPC15array5Array3popGsE(stack);
            if (indent > 0) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 93);
            _tmp = undefined;
            continue;
          }
        } else {
          const _Object = _x;
          const _iterator = _Object._0;
          const _first = _Object._1;
          const _bind$2 = _M0MPB4Iter4nextGUsRPC14json4JsonEE(_iterator);
          if (_bind$2 === undefined) {
            depth = depth - 1 | 0;
            _M0MPC15array5Array3popGsE(stack);
            if (indent > 0 && !_first) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 125);
            _tmp = undefined;
            continue;
          } else {
            const _Some = _bind$2;
            const _x$2 = _Some;
            const _k = _x$2._0;
            const _v = _x$2._1;
            let v2 = _v;
            if (replacer === undefined) {
            } else {
              const _Some$2 = replacer;
              const _replacer = _Some$2;
              const _func = _replacer.f;
              const _bind$3 = _func(_k, _v);
              if (_bind$3 === undefined) {
                _tmp = undefined;
                continue;
              } else {
                const _Some$3 = _bind$3;
                const _v$2 = _Some$3;
                v2 = _v$2;
              }
            }
            if (!_first) {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
            }
            if (indent > 0) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
            _M0FPC14json14write__escaped(buf, _k, escape_slash);
            const _p = "\":";
            buf.val = `${buf.val}${_p}`;
            if (indent > 0) {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 32);
            }
            _Object._1 = false;
            _tmp = v2;
            continue;
          }
        }
      }
    } else {
      const _Some = x;
      const _value = _Some;
      switch (_value.$tag) {
        case 6: {
          const _Object = _value;
          const _members = _Object._0;
          if (_members.size === 0) {
            const _p = "{}";
            buf.val = `${buf.val}${_p}`;
          } else {
            depth = depth + 1 | 0;
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 123);
            _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(stack, new _M0DTPC14json10WriteFrame6Object(_M0MPB3Map4iterGsRPC14json4JsonE(_members), true));
          }
          break;
        }
        case 5: {
          const _Array = _value;
          const _arr = _Array._0;
          if (_arr.len === 0) {
            const _p = "[]";
            buf.val = `${buf.val}${_p}`;
          } else {
            depth = depth + 1 | 0;
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 91);
            if (indent > 0) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(stack, new _M0DTPC14json10WriteFrame5Array(_arr, 0));
          }
          break;
        }
        case 4: {
          const _String = _value;
          const _s = _String._0;
          _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
          _M0FPC14json14write__escaped(buf, _s, escape_slash);
          _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
          break;
        }
        case 3: {
          const _Number = _value;
          const _n = _Number._0;
          const _repr = _Number._1;
          if (_repr === undefined) {
            if (!(_n >= _M0FPB18double__min__value && _n <= _M0FPB18double__max__value)) {
              _tmp = _M0MPC14json4Json4JsonGdE(_n);
              continue _L;
            } else {
              _M0MPB13StringBuilder13write__objectGdE(buf, _n);
            }
          } else {
            const _Some$2 = _repr;
            const _r = _Some$2;
            buf.val = `${buf.val}${_r}`;
          }
          break;
        }
        case 1: {
          const _p = "true";
          buf.val = `${buf.val}${_p}`;
          break;
        }
        case 2: {
          const _p$2 = "false";
          buf.val = `${buf.val}${_p$2}`;
          break;
        }
        default: {
          const _p$3 = "null";
          buf.val = `${buf.val}${_p$3}`;
        }
      }
      _tmp = undefined;
      continue;
    }
  }
  return buf.val;
}
function _M0MPC15debug4Repr4ReprGiE(value) {
  return _M0IPC13int3IntPC15debug5Debug8to__repr(value);
}
function _M0MPC15debug4Repr4ReprGsE(value) {
  return _M0IPC16string6StringPC15debug5Debug8to__repr(value);
}
function _M0MPC15debug4Repr8children(self) {
  let value;
  _L: {
    _L$2: {
      switch (self.$tag) {
        case 0: {
          break _L$2;
        }
        case 1: {
          break _L$2;
        }
        case 2: {
          break _L$2;
        }
        case 3: {
          break _L$2;
        }
        case 4: {
          break _L$2;
        }
        case 5: {
          break _L$2;
        }
        case 6: {
          break _L$2;
        }
        case 15: {
          break _L$2;
        }
        case 17: {
          break _L$2;
        }
        case 7: {
          const _Tuple = self;
          const _xs = _Tuple._0;
          return _xs;
        }
        case 8: {
          const _Array = self;
          const _xs$2 = _Array._0;
          return _xs$2;
        }
        case 9: {
          const _Record = self;
          const _xs$3 = _Record._0;
          return _xs$3;
        }
        case 10: {
          const _Enum = self;
          const _xs$4 = _Enum._1;
          return _xs$4;
        }
        case 11: {
          const _Map = self;
          const _xs$5 = _Map._0;
          return _xs$5;
        }
        case 14: {
          const _Opaque = self;
          const _value = _Opaque._1;
          value = _value;
          break _L;
        }
        case 12: {
          const _RecordField = self;
          const _value$2 = _RecordField._1;
          value = _value$2;
          break _L;
        }
        case 13: {
          const _EnumLabeledArg = self;
          const _value$3 = _EnumLabeledArg._1;
          value = _value$3;
          break _L;
        }
        default: {
          const _MapEntry = self;
          const _key = _MapEntry._0;
          const _value$4 = _MapEntry._1;
          return new _M0TPB5ArrayGRPC15debug4ReprE([_key, _value$4], 2);
        }
      }
    }
    return new _M0TPB5ArrayGRPC15debug4ReprE([], 0);
  }
  return new _M0TPB5ArrayGRPC15debug4ReprE([value], 1);
}
function _M0MPC15debug4Repr14with__children(self, children) {
  _L: {
    switch (self.$tag) {
      case 0: {
        break _L;
      }
      case 1: {
        break _L;
      }
      case 2: {
        break _L;
      }
      case 3: {
        break _L;
      }
      case 4: {
        break _L;
      }
      case 5: {
        break _L;
      }
      case 6: {
        break _L;
      }
      case 15: {
        break _L;
      }
      case 17: {
        break _L;
      }
      case 7: {
        return new _M0DTPC15debug4Repr5Tuple(children);
      }
      case 8: {
        return new _M0DTPC15debug4Repr5Array(children);
      }
      case 9: {
        return new _M0DTPC15debug4Repr6Record(children);
      }
      case 10: {
        const _Enum = self;
        const _name = _Enum._0;
        return new _M0DTPC15debug4Repr4Enum(_name, children);
      }
      case 11: {
        return new _M0DTPC15debug4Repr3Map(children);
      }
      case 12: {
        const _RecordField = self;
        const _name$2 = _RecordField._0;
        if (children.len === 1) {
          const _value = children.buf[0];
          return new _M0DTPC15debug4Repr11RecordField(_name$2, _value);
        } else {
          return new _M0DTPC15debug4Repr11RecordField(_name$2, _M0DTPC15debug4Repr7Omitted__);
        }
      }
      case 13: {
        const _EnumLabeledArg = self;
        const _label = _EnumLabeledArg._0;
        if (children.len === 1) {
          const _value = children.buf[0];
          return new _M0DTPC15debug4Repr14EnumLabeledArg(_label, _value);
        } else {
          return new _M0DTPC15debug4Repr14EnumLabeledArg(_label, _M0DTPC15debug4Repr7Omitted__);
        }
      }
      case 16: {
        if (children.len === 2) {
          const _key = children.buf[0];
          const _value = children.buf[1];
          return new _M0DTPC15debug4Repr8MapEntry(_key, _value);
        } else {
          return new _M0DTPC15debug4Repr8MapEntry(_M0DTPC15debug4Repr7Omitted__, _M0DTPC15debug4Repr7Omitted__);
        }
      }
      default: {
        const _Opaque = self;
        const _name$3 = _Opaque._0;
        if (children.len === 1) {
          const _value = children.buf[0];
          return new _M0DTPC15debug4Repr6Opaque(_name$3, _value);
        } else {
          return new _M0DTPC15debug4Repr6Opaque(_name$3, _M0DTPC15debug4Repr7Omitted__);
        }
      }
    }
  }
  return self;
}
function _M0MPC15debug4Repr4ctor(name, args) {
  const _p = _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(args.len);
  const _p$2 = args.len;
  const _p$3 = args.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      const _p$6 = _p$5._0;
      const _p$7 = _p$5._1;
      let _p$8;
      if (_p$6 === undefined) {
        _p$8 = _p$7;
      } else {
        const _p$9 = _p$6;
        const _p$10 = _p$9;
        _p$8 = new _M0DTPC15debug4Repr14EnumLabeledArg(_p$10, _p$7);
      }
      _p.buf[_p$4] = _p$8;
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC15debug4Repr4Enum(name, _p);
}
function _M0MPC15debug4Repr7shallow(self) {
  return _M0MPC15debug4Repr14with__children(self, new _M0TPB5ArrayGRPC15debug4ReprE([], 0));
}
function _M0IPC15debug13ContentParensPB3Add3add(self, other) {
  return new _M0TPC15debug13ContentParens(self.size + other.size | 0, _M0IPC15array5ArrayPB3Add3addGsE(self.lines, other.lines));
}
function _M0FPC15debug14empty__content() {
  return new _M0TPC15debug7Content(0, new _M0TPB5ArrayGsE([], 0), false);
}
function _M0FPC15debug8verbatim(x) {
  return new _M0TPC15debug13ContentParens(1, new _M0TPB5ArrayGsE([x], 1));
}
function _M0FPC15debug15content__parens(size, lines) {
  return new _M0TPC15debug13ContentParens(size, lines);
}
function _M0FPC15debug12leaf_2einner(x, needs_parens) {
  return new _M0TPC15debug7Content(1, new _M0TPB5ArrayGsE([x], 1), needs_parens);
}
function _M0FPC15debug11with__lines(r, f) {
  return new _M0TPC15debug13ContentParens(r.size, f(r.lines));
}
function _M0MPC15debug7Content20with__lines__content(r, f) {
  return new _M0TPC15debug7Content(r.size, f(r.lines), r.needs_parens);
}
function _M0FPC15debug15surround__lines(start, finish, lines) {
  if (lines.len === 0) {
    return new _M0TPB5ArrayGsE([`${start}${finish}`], 1);
  } else {
    if (lines.len === 1) {
      const _item = lines.buf[0];
      return new _M0TPB5ArrayGsE([`${start}${_item}${finish}`], 1);
    } else {
      const _first = lines.buf[0];
      const _bind = lines.len - 1 | 0;
      const _last = lines.buf[_bind];
      const _x = new _M0TPB9ArrayViewGsE(lines.buf, 1, lines.len - 1 | 0);
      const _self = new _M0TPB5ArrayGsE([], 0);
      _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(_self, `${start}${_first}`);
      _M0MPC15array5Array10push__iterGsE(_self, _M0MPC15array9ArrayView4iterGsE(_x));
      _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(_self, `${_last}${finish}`);
      return _self;
    }
  }
}
function _M0FPC15debug8surround(start, finish, r) {
  return _M0FPC15debug11with__lines(r, (lines) => _M0FPC15debug15surround__lines(start, finish, lines));
}
function _M0MPC15debug7Content8no__wrap(c) {
  return new _M0TPC15debug13ContentParens(c.size, c.lines);
}
function _M0FPC15debug6parens(r) {
  return new _M0TPC15debug7Content(r.size, r.lines, true);
}
function _M0FPC15debug10no__parens(r) {
  return new _M0TPC15debug7Content(r.size, r.lines, false);
}
function _M0FPC15debug15compact__middle(middle) {
  const parts = new _M0TPB5ArrayGRPC16string10StringViewE([], 0);
  const _bind = middle.end - middle.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const m = middle.buf[middle.start + _ | 0];
      const t = _M0MPC16string6String4trim(m, undefined);
      if (_M0IP016_24default__implPB2Eq10not__equalGRPC16string10StringViewE(t, _M0FPC15debug15compact__middleN6recordS4406)) {
        _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(parts, t);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const joined0 = _M0MPC15array5Array4joinGRPC16string10StringViewE(parts, _M0FPC15debug15compact__middleN6recordS4407);
  return _M0MPC16option6Option10unwrap__orGRPB5ArrayGRP27ZSY22215gdsii11FlatPolygonEE(_M0MPC16string6String13strip__suffix(joined0, _M0FPC15debug15compact__middleN6recordS4408), new _M0TPC16string10StringView(joined0, 0, joined0.length));
}
function _M0FPC15debug14compact__lines(lines) {
  if (lines.len === 0) {
    return new _M0TPB5ArrayGsE([], 0);
  } else {
    if (lines.len === 1) {
      const _x = lines.buf[0];
      return new _M0TPB5ArrayGsE([_x], 1);
    } else {
      const _first = lines.buf[0];
      const _bind = lines.len - 1 | 0;
      const _last = lines.buf[_bind];
      const _bind$2 = lines.buf;
      const _bind$3 = lines.len - 1 | 0;
      const _x = new _M0TPB9ArrayViewGsE(_bind$2, 1, _bind$3);
      if (_first === "[" && _last === "]" || _first === "{" && _last === "}") {
        const joined = _M0FPC15debug15compact__middle(_x);
        if (_first === "{") {
          const s1 = _M0MPC16option6Option10unwrap__orGRPB5ArrayGRP27ZSY22215gdsii11FlatPolygonEE(_M0MPC16string10StringView13strip__prefix(joined, _M0FPC15debug14compact__linesN6recordS4417), joined);
          const inner = _M0MPC16option6Option10unwrap__orGRPB5ArrayGRP27ZSY22215gdsii11FlatPolygonEE(_M0MPC16string10StringView13strip__suffix(s1, _M0FPC15debug14compact__linesN6recordS4418), s1);
          if (_M0IPC16string10StringViewPB2Eq5equal(inner, _M0FPC15debug14compact__linesN6recordS4419)) {
            return new _M0TPB5ArrayGsE(["{}"], 1);
          } else {
            const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p = "{ ";
            _string_builder.val = `${_string_builder.val}${_p}`;
            _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(_string_builder, inner);
            const _p$2 = " }";
            _string_builder.val = `${_string_builder.val}${_p$2}`;
            return new _M0TPB5ArrayGsE([_string_builder.val], 1);
          }
        } else {
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p = "[";
          _string_builder.val = `${_string_builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(_string_builder, joined);
          const _p$2 = "]";
          _string_builder.val = `${_string_builder.val}${_p$2}`;
          return new _M0TPB5ArrayGsE([_string_builder.val], 1);
        }
      } else {
        if (_M0MPC16string6String11has__suffix(_first, _M0FPC15debug14compact__linesN6recordS4420) && _last === ")") {
          const joined = _M0FPC15debug15compact__middle(_x);
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, _first);
          _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(_string_builder, joined);
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, _last);
          return new _M0TPB5ArrayGsE([_string_builder.val], 1);
        } else {
          const parts = new _M0TPB5ArrayGRPC16string10StringViewE([new _M0TPC16string10StringView(_first, 0, _first.length)], 1);
          const _bind$4 = _bind$3 - 1 | 0;
          let _tmp = 0;
          while (true) {
            const _ = _tmp;
            if (_ < _bind$4) {
              const m = _bind$2[1 + _ | 0];
              _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(parts, _M0MPC16string6String4trim(m, undefined));
              _tmp = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(parts, _M0MPC16string6String4trim(_last, undefined));
          return new _M0TPB5ArrayGsE([_M0MPC15array5Array4joinGRPC16string10StringViewE(parts, _M0FPC15debug14compact__linesN6recordS4421)], 1);
        }
      }
    }
  }
}
function _M0MPC15debug7Content7compact(r) {
  return _M0MPC15debug7Content20with__lines__content(r, _M0FPC15debug14compact__lines);
}
function _M0FPC15debug6indent(prefix, r) {
  return _M0FPC15debug11with__lines(r, (lines) => {
    const _p = _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(lines.len);
    const _p$2 = lines.len;
    const _p$3 = lines.buf;
    let _tmp = 0;
    while (true) {
      const _p$4 = _tmp;
      if (_p$4 < _p$2) {
        const _p$5 = _p$3[_p$4];
        const _p$6 = `${prefix}${_p$5}`;
        _p.buf[_p$4] = _p$6;
        _tmp = _p$4 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _p;
  });
}
function _M0FPC15debug14indent__spaces(n, r) {
  return _M0FPC15debug6indent(_M0MPC16string6String6repeat(" ", n), r);
}
function _M0FPC15debug21push__indented__items(out, indent_by, contents) {
  const _bind = contents.len;
  const _bind$2 = contents.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const item = _bind$2[_];
      const _p = new _M0TPB5ArrayGsE([], 0);
      const _p$2 = item.len;
      const _p$3 = item.buf;
      let item_lines;
      let _tmp$2 = 0;
      while (true) {
        const _p$4 = _tmp$2;
        if (_p$4 < _p$2) {
          const _p$5 = _p$3[_p$4];
          const _p$6 = "";
          if (!(_p$5 === _p$6)) {
            _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(_p, _p$5);
          }
          _tmp$2 = _p$4 + 1 | 0;
          continue;
        } else {
          item_lines = _p;
          break;
        }
      }
      if (item_lines.len === 0) {
      } else {
        if (item_lines.len === 1) {
          const _x = item_lines.buf[0];
          _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(out, `${_M0MPC16string6String6repeat(" ", indent_by)}${_x},`);
        } else {
          const _first = item_lines.buf[0];
          const _bind$3 = item_lines.len - 1 | 0;
          const _last = item_lines.buf[_bind$3];
          const _x_buf = item_lines.buf;
          const _x_end = item_lines.len - 1 | 0;
          _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(out, `${_M0MPC16string6String6repeat(" ", indent_by)}${_first}`);
          const _bind$4 = _x_end - 1 | 0;
          let _tmp$3 = 0;
          while (true) {
            const _$2 = _tmp$3;
            if (_$2 < _bind$4) {
              const mid = _x_buf[1 + _$2 | 0];
              _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(out, `${_M0MPC16string6String6repeat(" ", indent_by)}${mid}`);
              _tmp$3 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(out, `${_M0MPC16string6String6repeat(" ", indent_by)}${_last},`);
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPC15debug19bracket__seq__lines(open, close, indent_by, contents) {
  if (contents.len === 0) {
    return new _M0TPB5ArrayGsE([`${open}${close}`], 1);
  } else {
    if (contents.len === 1) {
      const _item = contents.buf[0];
      if (_item.len > 1) {
        const lines = _M0FPC15debug14indent__spaces(indent_by, new _M0TPC15debug13ContentParens(0, _item)).lines;
        if (!(lines.len === 0)) {
          const last_i = lines.len - 1 | 0;
          if (last_i < 0 || last_i >= lines.len) {
            $panic();
          }
          const _bind = `${lines.buf[last_i]},`;
          if (last_i < 0 || last_i >= lines.len) {
            $panic();
          }
          lines.buf[last_i] = _bind;
        }
        const _self = new _M0TPB5ArrayGsE([], 0);
        _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(_self, open);
        _M0MPC15array5Array10push__iterGsE(_self, _M0MPC15array5Array4iterGsE(lines));
        _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(_self, close);
        return _self;
      } else {
        const inner = _M0FPC15debug14compact__lines(_item);
        if (inner.len === 0) {
          return new _M0TPB5ArrayGsE([`${open}${close}`], 1);
        } else {
          if (inner.len === 1) {
            const _x = inner.buf[0];
            if (open === "{" && close === "}") {
              const inner$2 = _M0MPC16string6String4trim(_x, undefined);
              if (_M0IPC16string10StringViewPB2Eq5equal(inner$2, _M0FPC15debug19bracket__seq__linesN6recordS4469)) {
                return new _M0TPB5ArrayGsE(["{}"], 1);
              } else {
                const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                const _p = "{ ";
                _string_builder.val = `${_string_builder.val}${_p}`;
                _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(_string_builder, inner$2);
                const _p$2 = " }";
                _string_builder.val = `${_string_builder.val}${_p$2}`;
                return new _M0TPB5ArrayGsE([_string_builder.val], 1);
              }
            } else {
              return new _M0TPB5ArrayGsE([`${open}${_x}${close}`], 1);
            }
          } else {
            const _self = new _M0TPB5ArrayGsE([], 0);
            _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(_self, open);
            _M0MPC15array5Array10push__iterGsE(_self, _M0MPC15array5Array4iterGsE(_M0FPC15debug14indent__spaces(indent_by, new _M0TPC15debug13ContentParens(0, _item)).lines));
            _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(_self, close);
            return _self;
          }
        }
      }
    } else {
      const out = new _M0TPB5ArrayGsE([open], 1);
      _M0FPC15debug21push__indented__items(out, indent_by, contents);
      _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(out, close);
      return out;
    }
  }
}
function _M0FPC15debug17comma__seq__lines(begin, end, contents) {
  if (begin === "[" && end === "]") {
    return _M0FPC15debug19bracket__seq__lines("[", "]", 2, contents);
  } else {
    if (begin === "{" && end === "}") {
      return _M0FPC15debug19bracket__seq__lines("{", "}", 2, contents);
    } else {
      if (begin === "" && end === "") {
        let lines;
        if (contents.len === 0) {
          lines = new _M0TPB5ArrayGsE([`${begin}${end}`], 1);
        } else {
          if (contents.len === 1) {
            const _item = contents.buf[0];
            lines = _M0FPC15debug15surround__lines(begin, end, _item);
          } else {
            const _first = contents.buf[0];
            const _bind = contents.len - 1 | 0;
            const _last = contents.buf[_bind];
            const _x_buf = contents.buf;
            const _x_end = contents.len - 1 | 0;
            const space = _M0MPC16string6String6repeat(" ", begin.length);
            const middle_lines = new _M0TPB5ArrayGsE([], 0);
            const _bind$2 = _x_end - 1 | 0;
            let _tmp = 0;
            while (true) {
              const _ = _tmp;
              if (_ < _bind$2) {
                const item = _x_buf[1 + _ | 0];
                const _bind$3 = _M0FPC15debug15surround__lines(space, ",", item);
                _M0MPC15array5Array6appendGsE(middle_lines, new _M0TPB9ArrayViewGsE(_bind$3.buf, 0, _bind$3.len));
                _tmp = _ + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const _self = new _M0TPB5ArrayGsE([], 0);
            _M0MPC15array5Array10push__iterGsE(_self, _M0MPC15array5Array4iterGsE(_M0FPC15debug15surround__lines(begin, ",", _first)));
            _M0MPC15array5Array10push__iterGsE(_self, _M0MPC15array5Array4iterGsE(middle_lines));
            _M0MPC15array5Array10push__iterGsE(_self, _M0MPC15array5Array4iterGsE(_M0FPC15debug15surround__lines(space, end, _last)));
            lines = _self;
          }
        }
        const _p = new _M0TPB5ArrayGsE([], 0);
        const _p$2 = lines.len;
        const _p$3 = lines.buf;
        let _tmp = 0;
        while (true) {
          const _p$4 = _tmp;
          if (_p$4 < _p$2) {
            const _p$5 = _p$3[_p$4];
            const _p$6 = "";
            if (!(_p$5 === _p$6)) {
              _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(_p, _p$5);
            }
            _tmp = _p$4 + 1 | 0;
            continue;
          } else {
            return _p;
          }
        }
      } else {
        if (contents.len === 0) {
          return new _M0TPB5ArrayGsE([`${begin}${end}`], 1);
        } else {
          if (contents.len === 1) {
            const _item = contents.buf[0];
            const _p = new _M0TPB5ArrayGsE([], 0);
            const _p$2 = _item.len;
            const _p$3 = _item.buf;
            let item_lines;
            let _tmp = 0;
            while (true) {
              const _p$4 = _tmp;
              if (_p$4 < _p$2) {
                const _p$5 = _p$3[_p$4];
                const _p$6 = "";
                if (!(_p$5 === _p$6)) {
                  _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(_p, _p$5);
                }
                _tmp = _p$4 + 1 | 0;
                continue;
              } else {
                item_lines = _p;
                break;
              }
            }
            if (item_lines.len === 0) {
              return new _M0TPB5ArrayGsE([`${begin}${end}`], 1);
            } else {
              if (item_lines.len === 1) {
                const _x = item_lines.buf[0];
                return new _M0TPB5ArrayGsE([`${begin}${_x}${end}`], 1);
              } else {
                const _bind = item_lines.len - 1 | 0;
                const _last_line = item_lines.buf[_bind];
                const _x = new _M0TPB9ArrayViewGsE(item_lines.buf, 0, item_lines.len - 1 | 0);
                const _self = new _M0TPB5ArrayGsE([], 0);
                _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(_self, begin);
                const _p$4 = _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(_x.end - _x.start | 0);
                const _p$5 = _x.end - _x.start | 0;
                let _tmp$2 = 0;
                while (true) {
                  const _p$6 = _tmp$2;
                  if (_p$6 < _p$5) {
                    const _p$7 = _x.buf[_x.start + _p$6 | 0];
                    const _p$8 = `${_M0MPC16string6String6repeat(" ", 2)}${_p$7}`;
                    _p$4.buf[_p$6] = _p$8;
                    _tmp$2 = _p$6 + 1 | 0;
                    continue;
                  } else {
                    break;
                  }
                }
                _M0MPC15array5Array10push__iterGsE(_self, _M0MPC15array5Array4iterGsE(_p$4));
                _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(_self, `${_M0MPC16string6String6repeat(" ", 2)}${_last_line},`);
                _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(_self, end);
                return _self;
              }
            }
          } else {
            const out = new _M0TPB5ArrayGsE([begin], 1);
            _M0FPC15debug21push__indented__items(out, 2, contents);
            _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(out, end);
            return out;
          }
        }
      }
    }
  }
}
function _M0FPC15debug10comma__seq(begin, end, contents) {
  const _bind = contents.len;
  const _bind$2 = contents.buf;
  let _tmp = 0;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp;
    const size = _tmp$2;
    if (_ < _bind) {
      const c = _bind$2[_];
      _tmp = _ + 1 | 0;
      _tmp$2 = size + c.size | 0;
      continue;
    } else {
      const _p = _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(contents.len);
      const _p$2 = contents.len;
      const _p$3 = contents.buf;
      let _tmp$3 = 0;
      while (true) {
        const _p$4 = _tmp$3;
        if (_p$4 < _p$2) {
          const _p$5 = _p$3[_p$4];
          const _p$6 = _p$5.lines;
          _p.buf[_p$4] = _p$6;
          _tmp$3 = _p$4 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return new _M0TPC15debug7Content(size, _M0FPC15debug17comma__seq__lines(begin, end, _p), false);
    }
  }
}
function _M0FPC15debug14print__content(r) {
  return _M0MPC15array5Array4joinGsE(r.lines, _M0FPC15debug14print__contentN6recordS4524);
}
function _M0FPC15debug14with__resizing(threshold, rendered_children) {
  if (threshold <= 0) {
    return rendered_children;
  } else {
    const compacted = _M0MPC15debug7Content7compact(rendered_children);
    const _p = compacted.lines;
    let _tmp;
    let _p$2;
    _L: {
      _L$2: {
        const _p$3 = _p.len;
        const _p$4 = _p.buf;
        let _tmp$2 = 0;
        while (true) {
          const _p$5 = _tmp$2;
          if (_p$5 < _p$3) {
            const _p$6 = _p$4[_p$5];
            if (!(_p$6.length <= threshold)) {
              _p$2 = false;
              break _L$2;
            }
            _tmp$2 = _p$5 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp = true;
        break _L;
      }
      _tmp = _p$2;
    }
    if (_tmp) {
      return compacted;
    } else {
      return rendered_children;
    }
  }
}
function _M0MPC15debug4Repr17info__adds__depth(info) {
  let _tmp;
  switch (info.$tag) {
    case 12: {
      _tmp = true;
      break;
    }
    case 13: {
      _tmp = true;
      break;
    }
    case 16: {
      _tmp = true;
      break;
    }
    default: {
      _tmp = false;
    }
  }
  return !_tmp;
}
function _M0MPC15debug4Repr19prune__info_2einnerN2goS4531(replacement, d, node) {
  const children = _M0MPC15debug4Repr8children(node);
  if (d <= 0) {
    if (children.len === 0) {
      return node;
    } else {
      if (!_M0MPC15debug4Repr17info__adds__depth(node)) {
        const _p = _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(children.len);
        const _p$2 = children.len;
        const _p$3 = children.buf;
        let _tmp = 0;
        while (true) {
          const _p$4 = _tmp;
          if (_p$4 < _p$2) {
            const _p$5 = _p$3[_p$4];
            const _p$6 = _M0MPC15debug4Repr19prune__info_2einnerN2goS4531(replacement, d, _p$5);
            _p.buf[_p$4] = _p$6;
            _tmp = _p$4 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0MPC15debug4Repr14with__children(node, _p);
      } else {
        return replacement;
      }
    }
  } else {
    if (children.len === 0) {
      return node;
    } else {
      const next_depth = _M0MPC15debug4Repr17info__adds__depth(node) ? d - 1 | 0 : d;
      const _p = _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(children.len);
      const _p$2 = children.len;
      const _p$3 = children.buf;
      let _tmp = 0;
      while (true) {
        const _p$4 = _tmp;
        if (_p$4 < _p$2) {
          const _p$5 = _p$3[_p$4];
          const _p$6 = _M0MPC15debug4Repr19prune__info_2einnerN2goS4531(replacement, next_depth, _p$5);
          _p.buf[_p$4] = _p$6;
          _tmp = _p$4 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0MPC15debug4Repr14with__children(node, _p);
    }
  }
}
function _M0MPC15debug4Repr19prune__info_2einner(self, replacement, max_depth) {
  if (max_depth === undefined) {
    return self;
  } else {
    const _Some = max_depth;
    const _depth = _Some;
    return _M0MPC15debug4Repr19prune__info_2einnerN2goS4531(replacement, 1 > _depth ? 1 : _depth, self);
  }
}
function _M0MPC15debug4Repr11prune__info(self, replacement$46$opt, max_depth) {
  let replacement;
  if (replacement$46$opt === undefined) {
    replacement = _M0DTPC15debug4Repr7Omitted__;
  } else {
    const _Some = replacement$46$opt;
    replacement = _Some;
  }
  return _M0MPC15debug4Repr19prune__info_2einner(self, replacement, max_depth);
}
function _M0FPC15debug17is__unquoted__key(key) {
  let _cursor_228 = 0;
  const _input_end_230 = key.length;
  let _accept_state_231 = -1;
  let _match_end_232 = -1;
  let _labelled_block_result;
  _L: {
    if (_cursor_228 < _input_end_230) {
      let _labelled_block_result$2;
      _L$2: {
        const _next_char_237 = key.charCodeAt(_cursor_228);
        _cursor_228 = _cursor_228 + 1 | 0;
        if (_next_char_237 < 96) {
          if (_next_char_237 < 95) {
            _labelled_block_result = undefined;
            break _L;
          } else {
            _labelled_block_result$2 = undefined;
            break _L$2;
          }
        } else {
          if (_next_char_237 > 96) {
            if (_next_char_237 < 123) {
              _labelled_block_result$2 = undefined;
              break _L$2;
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          } else {
            _labelled_block_result = undefined;
            break _L;
          }
        }
      }
      while (true) {
        if (_cursor_228 < _input_end_230) {
          let _labelled_block_result$3;
          _L$3: {
            const _next_char_235 = key.charCodeAt(_cursor_228);
            _cursor_228 = _cursor_228 + 1 | 0;
            if (_next_char_235 < 91) {
              if (_next_char_235 < 58) {
                if (_next_char_235 < 48) {
                  _labelled_block_result = undefined;
                  break _L;
                } else {
                  _labelled_block_result$3 = undefined;
                  break _L$3;
                }
              } else {
                if (_next_char_235 > 64) {
                  _labelled_block_result$3 = undefined;
                  break _L$3;
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              }
            } else {
              if (_next_char_235 > 94) {
                if (_next_char_235 < 97) {
                  if (_next_char_235 < 96) {
                    _labelled_block_result$3 = undefined;
                    break _L$3;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  if (_next_char_235 > 122) {
                    _labelled_block_result = undefined;
                    break _L;
                  } else {
                    _labelled_block_result$3 = undefined;
                    break _L$3;
                  }
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            }
          }
          continue;
        } else {
          _accept_state_231 = 0;
          _match_end_232 = _cursor_228;
          _labelled_block_result = undefined;
          break _L;
        }
      }
    } else {
      _labelled_block_result = undefined;
      break _L;
    }
  }
  const _bind = _accept_state_231;
  if (_bind === 0) {
    return true;
  } else {
    return false;
  }
}
function _M0FPC15debug20pretty__print__label(name) {
  return _M0FPC15debug17is__unquoted__key(name) ? name : _M0MPC16string6String14escape_2einner(name, true);
}
function _M0MPC15debug4Repr13pretty__print(self, children) {
  switch (self.$tag) {
    case 0: {
      return _M0FPC15debug10comma__seq("(", ")", new _M0TPB5ArrayGRPC15debug13ContentParensE([], 0));
    }
    case 1: {
      const _Integer = self;
      const _s = _Integer._0;
      let _tmp;
      if (_s.length >= 1) {
        const _x = _s.charCodeAt(0);
        if (_x === 45) {
          _tmp = 1;
        } else {
          _tmp = 0;
        }
      } else {
        _tmp = 0;
      }
      return _M0FPC15debug10no__parens(_M0FPC15debug15content__parens(_tmp, new _M0TPB5ArrayGsE([_s], 1)));
    }
    case 2: {
      const _DoubleLit = self;
      const _x = _DoubleLit._0;
      const needs_parens = 1 / _x < 0;
      return _M0FPC15debug12leaf_2einner(String(_x), needs_parens);
    }
    case 3: {
      const _FloatLit = self;
      const _x$2 = _FloatLit._0;
      const needs_parens$2 = Math.fround(Math.fround(1) / _x$2) < Math.fround(0);
      return _M0FPC15debug12leaf_2einner(_M0IPC15float5FloatPB4Show10to__string(_x$2), needs_parens$2);
    }
    case 4: {
      const _BoolLit = self;
      const _x$3 = _BoolLit._0;
      return _M0FPC15debug12leaf_2einner(_x$3 ? "true" : "false", false);
    }
    case 5: {
      const _CharLit = self;
      const _x$4 = _CharLit._0;
      return _M0FPC15debug12leaf_2einner(_M0MPC14char4Char14escape_2einner(_x$4, true), false);
    }
    case 6: {
      const _StringLit = self;
      const _x$5 = _StringLit._0;
      return _M0FPC15debug10no__parens(_M0FPC15debug8verbatim(_M0MPC16string6String14escape_2einner(_x$5, true)));
    }
    case 7: {
      const _p = _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(children.len);
      const _p$2 = children.len;
      const _p$3 = children.buf;
      let _tmp$2 = 0;
      while (true) {
        const _p$4 = _tmp$2;
        if (_p$4 < _p$2) {
          const _p$5 = _p$3[_p$4];
          const _p$6 = _M0MPC15debug7Content8no__wrap(_p$5);
          _p.buf[_p$4] = _p$6;
          _tmp$2 = _p$4 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FPC15debug10comma__seq("(", ")", _p);
    }
    case 10: {
      const _Enum = self;
      const _name = _Enum._0;
      if (children.len === 0) {
        return _M0FPC15debug10no__parens(_M0FPC15debug8verbatim(_name));
      } else {
        if (_name === "Tuple") {
          const _p$4 = _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(children.len);
          const _p$5 = children.len;
          const _p$6 = children.buf;
          let _tmp$3 = 0;
          while (true) {
            const _p$7 = _tmp$3;
            if (_p$7 < _p$5) {
              const _p$8 = _p$6[_p$7];
              const _p$9 = _M0MPC15debug7Content8no__wrap(_p$8);
              _p$4.buf[_p$7] = _p$9;
              _tmp$3 = _p$7 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          return _M0FPC15debug10comma__seq("(", ")", _p$4);
        } else {
          const _tmp$3 = `${_name}(`;
          const _p$4 = _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(children.len);
          const _p$5 = children.len;
          const _p$6 = children.buf;
          let _tmp$4 = 0;
          while (true) {
            const _p$7 = _tmp$4;
            if (_p$7 < _p$5) {
              const _p$8 = _p$6[_p$7];
              const _p$9 = _M0MPC15debug7Content8no__wrap(_p$8);
              _p$4.buf[_p$7] = _p$9;
              _tmp$4 = _p$7 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          return _M0FPC15debug10comma__seq(_tmp$3, ")", _p$4);
        }
      }
    }
    case 8: {
      const _p$4 = _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(children.len);
      const _p$5 = children.len;
      const _p$6 = children.buf;
      let _tmp$3 = 0;
      while (true) {
        const _p$7 = _tmp$3;
        if (_p$7 < _p$5) {
          const _p$8 = _p$6[_p$7];
          const _p$9 = _M0MPC15debug7Content8no__wrap(_p$8);
          _p$4.buf[_p$7] = _p$9;
          _tmp$3 = _p$7 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FPC15debug10comma__seq("[", "]", _p$4);
    }
    case 9: {
      const _p$7 = _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(children.len);
      const _p$8 = children.len;
      const _p$9 = children.buf;
      let _tmp$4 = 0;
      while (true) {
        const _p$10 = _tmp$4;
        if (_p$10 < _p$8) {
          const _p$11 = _p$9[_p$10];
          const _p$12 = _M0MPC15debug7Content8no__wrap(_p$11);
          _p$7.buf[_p$10] = _p$12;
          _tmp$4 = _p$10 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FPC15debug10comma__seq("{", "}", _p$7);
    }
    case 14: {
      const _Opaque = self;
      const _name$2 = _Opaque._0;
      if (children.len === 0) {
        return _M0FPC15debug10no__parens(_M0FPC15debug8surround("<", ">", _M0FPC15debug8verbatim(_name$2)));
      } else {
        const _tmp$5 = _M0FPC15debug8verbatim(`${_name$2}:`);
        const _p$10 = _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(children.len);
        const _p$11 = children.len;
        const _p$12 = children.buf;
        let _tmp$6 = 0;
        while (true) {
          const _p$13 = _tmp$6;
          if (_p$13 < _p$11) {
            const _p$14 = _p$12[_p$13];
            const _p$15 = _M0MPC15debug7Content8no__wrap(_p$14);
            _p$10.buf[_p$13] = _p$15;
            _tmp$6 = _p$13 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const body = _M0IPC15debug13ContentParensPB3Add3add(_tmp$5, _M0FPC15debug6indent("  ", _M0MPC15debug7Content8no__wrap(_M0FPC15debug10comma__seq("", "", _p$10))));
        return _M0FPC15debug10no__parens(_M0FPC15debug8surround("<", ">", body));
      }
    }
    case 15: {
      const _Literal = self;
      const _str = _Literal._0;
      return _M0FPC15debug10no__parens(_M0FPC15debug8verbatim(_str));
    }
    case 11: {
      const _p$10 = _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(children.len);
      const _p$11 = children.len;
      const _p$12 = children.buf;
      let _tmp$5 = 0;
      while (true) {
        const _p$13 = _tmp$5;
        if (_p$13 < _p$11) {
          const _p$14 = _p$12[_p$13];
          const _p$15 = _M0MPC15debug7Content8no__wrap(_p$14);
          _p$10.buf[_p$13] = _p$15;
          _tmp$5 = _p$13 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FPC15debug10comma__seq("{", "}", _p$10);
    }
    case 16: {
      if (children.len === 2) {
        const _key = children.buf[0];
        const _val = children.buf[1];
        const k = _M0MPC15debug7Content8no__wrap(_key);
        const v = _M0MPC15debug7Content8no__wrap(_val);
        const _bind = v.lines;
        if (_bind.len === 0) {
          return _M0FPC15debug14empty__content();
        } else {
          const _first = _bind.buf[0];
          const _x$6 = new _M0TPB9ArrayViewGsE(_bind.buf, 1, _bind.len);
          const head = `${_M0FPC15debug14print__content(_M0FPC15debug8surround("", ": ", k))}${_first}`;
          const _tmp$6 = (1 + k.size | 0) + v.size | 0;
          const _self = new _M0TPB5ArrayGsE([], 0);
          _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(_self, head);
          _M0MPC15array5Array10push__iterGsE(_self, _M0MPC15array9ArrayView4iterGsE(_x$6));
          return _M0FPC15debug10no__parens(_M0FPC15debug15content__parens(_tmp$6, _self));
        }
      } else {
        return _M0FPC15debug14empty__content();
      }
    }
    case 13: {
      const _EnumLabeledArg = self;
      const _name$3 = _EnumLabeledArg._0;
      if (children.len === 1) {
        const _val = children.buf[0];
        const _bind = _val.lines;
        if (_bind.len === 0) {
          return _M0FPC15debug14empty__content();
        } else {
          const _first = _bind.buf[0];
          const _x$6 = new _M0TPB9ArrayViewGsE(_bind.buf, 1, _bind.len);
          const _tmp$6 = 1 + _val.size | 0;
          const _self = new _M0TPB5ArrayGsE([], 0);
          _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(_self, `${_name$3}=${_first}`);
          _M0MPC15array5Array10push__iterGsE(_self, _M0MPC15array9ArrayView4iterGsE(_x$6));
          return _M0FPC15debug10no__parens(_M0FPC15debug15content__parens(_tmp$6, _self));
        }
      } else {
        return _M0FPC15debug14empty__content();
      }
    }
    case 12: {
      const _RecordField = self;
      const _name$4 = _RecordField._0;
      if (children.len === 1) {
        const _val = children.buf[0];
        const label = _M0FPC15debug20pretty__print__label(_name$4);
        const v = _M0MPC15debug7Content8no__wrap(_val);
        const _bind = v.lines;
        if (_bind.len === 0) {
          return _M0FPC15debug14empty__content();
        } else {
          const _first = _bind.buf[0];
          const _x$6 = new _M0TPB9ArrayViewGsE(_bind.buf, 1, _bind.len);
          const _tmp$6 = 1 + v.size | 0;
          const _self = new _M0TPB5ArrayGsE([], 0);
          _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(_self, `${label}: ${_first}`);
          _M0MPC15array5Array10push__iterGsE(_self, _M0MPC15array9ArrayView4iterGsE(_x$6));
          return _M0FPC15debug10no__parens(_M0FPC15debug15content__parens(_tmp$6, _self));
        }
      } else {
        return _M0FPC15debug14empty__content();
      }
    }
    default: {
      return _M0FPC15debug6parens(_M0FPC15debug8verbatim("..."));
    }
  }
}
function _M0MPC15debug4Repr12render__repr(self, threshold) {
  const label = _M0MPC15debug4Repr7shallow(self);
  const _p = _M0MPC15debug4Repr8children(self);
  const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(_p.len);
  const _p$3 = _p.len;
  const _p$4 = _p.buf;
  let _tmp = 0;
  while (true) {
    const _p$5 = _tmp;
    if (_p$5 < _p$3) {
      const _p$6 = _p$4[_p$5];
      const _p$7 = _M0MPC15debug4Repr12render__repr(_p$6, threshold);
      _p$2.buf[_p$5] = _p$7;
      _tmp = _p$5 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const children = _p$2;
  return _M0FPC15debug14with__resizing(threshold, _M0MPC15debug4Repr13pretty__print(label, children));
}
function _M0FPC15debug14render__pruned(r, max_depth) {
  const info = _M0MPC15debug4Repr11prune__info(r, undefined, max_depth);
  return _M0FPC15debug14print__content(_M0MPC15debug7Content8no__wrap(_M0MPC15debug4Repr12render__repr(info, 70)));
}
function _M0FPC15debug6render(r, max_depth) {
  return _M0FPC15debug14render__pruned(r, _M0MPC16option6Option10unwrap__orGiE(max_depth, 16));
}
function _M0FPC15debug10to__stringGRP27ZSY22215gdsii10RecordTypeE(x) {
  return _M0FPC15debug6render(_M0IP27ZSY22215gdsii10RecordTypePC15debug5Debug8to__repr(x), undefined);
}
function _M0FPC15debug10to__stringGRP27ZSY22215gdsii8DataTypeE(x) {
  return _M0FPC15debug6render(_M0IP27ZSY22215gdsii8DataTypePC15debug5Debug8to__repr(x), undefined);
}
function _M0FPC15debug10to__stringGRP27ZSY22215gdsii11DecodeStateE(x) {
  return _M0FPC15debug6render(_M0IP27ZSY22215gdsii11DecodeStatePC15debug5Debug8to__repr(x), undefined);
}
function _M0FPC15debug10to__stringGRP27ZSY22215gdsii8GdsErrorE(x) {
  return _M0FPC15debug6render(_M0IP27ZSY22215gdsii8GdsErrorPC15debug5Debug8to__repr(x), undefined);
}
function _M0FPC15debug10to__stringGRPB5ArrayGiEE(x) {
  return _M0FPC15debug6render(_M0IPC15array5ArrayPC15debug5Debug8to__reprGiE(x), undefined);
}
function _M0IPC13int3IntPC15debug5Debug8to__repr(self) {
  const _p = _M0MPC13int3Int18to__string_2einner(self, 10);
  return new _M0DTPC15debug4Repr7Integer(_p);
}
function _M0IPC16double6DoublePC15debug5Debug8to__repr(self) {
  return new _M0DTPC15debug4Repr9DoubleLit(self);
}
function _M0IPC16string6StringPC15debug5Debug8to__repr(self) {
  return new _M0DTPC15debug4Repr9StringLit(self);
}
function _M0IPC15array5ArrayPC15debug5Debug8to__reprGiE(self) {
  const _p = _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(self.len);
  const _p$2 = self.len;
  const _p$3 = self.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      const _p$6 = _M0MPC15debug4Repr4ReprGiE(_p$5);
      _p.buf[_p$4] = _p$6;
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$4 = _p;
  return new _M0DTPC15debug4Repr5Array(_p$4);
}
function _M0IPC15array5ArrayPC15debug5Debug8to__reprGsE(self) {
  const _p = _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(self.len);
  const _p$2 = self.len;
  const _p$3 = self.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      const _p$6 = _M0MPC15debug4Repr4ReprGsE(_p$5);
      _p.buf[_p$4] = _p$6;
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$4 = _p;
  return new _M0DTPC15debug4Repr5Array(_p$4);
}
function _M0FPC14math3sin(_tmp) {
  return Math.sin(_tmp);
}
function _M0FPC14math3cos(_tmp) {
  return Math.cos(_tmp);
}
function _M0FPC14math5atan2(_tmp, _tmp$2) {
  return Math.atan2(_tmp, _tmp$2);
}
function _M0IP27ZSY22215gdsii10RecordTypePC15debug5Debug8to__repr(_x_1307) {
  switch (_x_1307.$tag) {
    case 0: {
      return _M0MPC15debug4Repr4ctor("Header", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 1: {
      return _M0MPC15debug4Repr4ctor("BgnLib", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 2: {
      return _M0MPC15debug4Repr4ctor("LibName", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 3: {
      return _M0MPC15debug4Repr4ctor("Units", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 4: {
      return _M0MPC15debug4Repr4ctor("EndLib", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 5: {
      return _M0MPC15debug4Repr4ctor("BgnStr", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 6: {
      return _M0MPC15debug4Repr4ctor("StrName", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 7: {
      return _M0MPC15debug4Repr4ctor("EndStr", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 8: {
      return _M0MPC15debug4Repr4ctor("Boundary", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 9: {
      return _M0MPC15debug4Repr4ctor("Path", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 10: {
      return _M0MPC15debug4Repr4ctor("Sref", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 11: {
      return _M0MPC15debug4Repr4ctor("Aref", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 12: {
      return _M0MPC15debug4Repr4ctor("Text", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 13: {
      return _M0MPC15debug4Repr4ctor("Layer", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 14: {
      return _M0MPC15debug4Repr4ctor("Datatype", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 15: {
      return _M0MPC15debug4Repr4ctor("Width", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 16: {
      return _M0MPC15debug4Repr4ctor("Xy", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 17: {
      return _M0MPC15debug4Repr4ctor("EndEl", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 18: {
      return _M0MPC15debug4Repr4ctor("Sname", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 19: {
      return _M0MPC15debug4Repr4ctor("ColRow", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 20: {
      return _M0MPC15debug4Repr4ctor("TextNode", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 21: {
      return _M0MPC15debug4Repr4ctor("Node", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 22: {
      return _M0MPC15debug4Repr4ctor("TextType", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 23: {
      return _M0MPC15debug4Repr4ctor("Presentation", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 24: {
      return _M0MPC15debug4Repr4ctor("Spacing", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 25: {
      return _M0MPC15debug4Repr4ctor("AsciiStringRec", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 26: {
      return _M0MPC15debug4Repr4ctor("Strans", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 27: {
      return _M0MPC15debug4Repr4ctor("Mag", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 28: {
      return _M0MPC15debug4Repr4ctor("Angle", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 29: {
      return _M0MPC15debug4Repr4ctor("UInteger", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 30: {
      return _M0MPC15debug4Repr4ctor("UString", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 31: {
      return _M0MPC15debug4Repr4ctor("RefLibs", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 32: {
      return _M0MPC15debug4Repr4ctor("Fonts", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 33: {
      return _M0MPC15debug4Repr4ctor("PathType", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 34: {
      return _M0MPC15debug4Repr4ctor("Generations", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 35: {
      return _M0MPC15debug4Repr4ctor("AttrTable", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 36: {
      return _M0MPC15debug4Repr4ctor("StypTable", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 37: {
      return _M0MPC15debug4Repr4ctor("StrType", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 38: {
      return _M0MPC15debug4Repr4ctor("ElFlags", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 39: {
      return _M0MPC15debug4Repr4ctor("ElKey", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 40: {
      return _M0MPC15debug4Repr4ctor("LinkType", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 41: {
      return _M0MPC15debug4Repr4ctor("LinkKeys", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 42: {
      return _M0MPC15debug4Repr4ctor("NodeType", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 43: {
      return _M0MPC15debug4Repr4ctor("PropAttr", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 44: {
      return _M0MPC15debug4Repr4ctor("PropValue", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 45: {
      return _M0MPC15debug4Repr4ctor("Box", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 46: {
      return _M0MPC15debug4Repr4ctor("BoxType", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 47: {
      return _M0MPC15debug4Repr4ctor("Plex", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 48: {
      return _M0MPC15debug4Repr4ctor("BgnExtn", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 49: {
      return _M0MPC15debug4Repr4ctor("EndExtn", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 50: {
      return _M0MPC15debug4Repr4ctor("TapeNum", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 51: {
      return _M0MPC15debug4Repr4ctor("TapeCode", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 52: {
      return _M0MPC15debug4Repr4ctor("StrClass", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 53: {
      return _M0MPC15debug4Repr4ctor("Reserved", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 54: {
      return _M0MPC15debug4Repr4ctor("Format", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 55: {
      return _M0MPC15debug4Repr4ctor("Mask", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 56: {
      return _M0MPC15debug4Repr4ctor("EndMasks", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 57: {
      return _M0MPC15debug4Repr4ctor("LibDirSize", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 58: {
      return _M0MPC15debug4Repr4ctor("SrfName", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 59: {
      return _M0MPC15debug4Repr4ctor("LibSecur", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    default: {
      const _Unknown = _x_1307;
      const _$42$arg_1308 = _Unknown._0;
      return _M0MPC15debug4Repr4ctor("Unknown", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([{ _0: undefined, _1: _M0IPC13int3IntPC15debug5Debug8to__repr(_$42$arg_1308) }], 1));
    }
  }
}
function _M0IP27ZSY22215gdsii10RecordTypePB2Eq5equal(_x_1299, _x_1300) {
  switch (_x_1299.$tag) {
    case 0: {
      if (_x_1300.$tag === 0) {
        return true;
      } else {
        return false;
      }
    }
    case 1: {
      if (_x_1300.$tag === 1) {
        return true;
      } else {
        return false;
      }
    }
    case 2: {
      if (_x_1300.$tag === 2) {
        return true;
      } else {
        return false;
      }
    }
    case 3: {
      if (_x_1300.$tag === 3) {
        return true;
      } else {
        return false;
      }
    }
    case 4: {
      if (_x_1300.$tag === 4) {
        return true;
      } else {
        return false;
      }
    }
    case 5: {
      if (_x_1300.$tag === 5) {
        return true;
      } else {
        return false;
      }
    }
    case 6: {
      if (_x_1300.$tag === 6) {
        return true;
      } else {
        return false;
      }
    }
    case 7: {
      if (_x_1300.$tag === 7) {
        return true;
      } else {
        return false;
      }
    }
    case 8: {
      if (_x_1300.$tag === 8) {
        return true;
      } else {
        return false;
      }
    }
    case 9: {
      if (_x_1300.$tag === 9) {
        return true;
      } else {
        return false;
      }
    }
    case 10: {
      if (_x_1300.$tag === 10) {
        return true;
      } else {
        return false;
      }
    }
    case 11: {
      if (_x_1300.$tag === 11) {
        return true;
      } else {
        return false;
      }
    }
    case 12: {
      if (_x_1300.$tag === 12) {
        return true;
      } else {
        return false;
      }
    }
    case 13: {
      if (_x_1300.$tag === 13) {
        return true;
      } else {
        return false;
      }
    }
    case 14: {
      if (_x_1300.$tag === 14) {
        return true;
      } else {
        return false;
      }
    }
    case 15: {
      if (_x_1300.$tag === 15) {
        return true;
      } else {
        return false;
      }
    }
    case 16: {
      if (_x_1300.$tag === 16) {
        return true;
      } else {
        return false;
      }
    }
    case 17: {
      if (_x_1300.$tag === 17) {
        return true;
      } else {
        return false;
      }
    }
    case 18: {
      if (_x_1300.$tag === 18) {
        return true;
      } else {
        return false;
      }
    }
    case 19: {
      if (_x_1300.$tag === 19) {
        return true;
      } else {
        return false;
      }
    }
    case 20: {
      if (_x_1300.$tag === 20) {
        return true;
      } else {
        return false;
      }
    }
    case 21: {
      if (_x_1300.$tag === 21) {
        return true;
      } else {
        return false;
      }
    }
    case 22: {
      if (_x_1300.$tag === 22) {
        return true;
      } else {
        return false;
      }
    }
    case 23: {
      if (_x_1300.$tag === 23) {
        return true;
      } else {
        return false;
      }
    }
    case 24: {
      if (_x_1300.$tag === 24) {
        return true;
      } else {
        return false;
      }
    }
    case 25: {
      if (_x_1300.$tag === 25) {
        return true;
      } else {
        return false;
      }
    }
    case 26: {
      if (_x_1300.$tag === 26) {
        return true;
      } else {
        return false;
      }
    }
    case 27: {
      if (_x_1300.$tag === 27) {
        return true;
      } else {
        return false;
      }
    }
    case 28: {
      if (_x_1300.$tag === 28) {
        return true;
      } else {
        return false;
      }
    }
    case 29: {
      if (_x_1300.$tag === 29) {
        return true;
      } else {
        return false;
      }
    }
    case 30: {
      if (_x_1300.$tag === 30) {
        return true;
      } else {
        return false;
      }
    }
    case 31: {
      if (_x_1300.$tag === 31) {
        return true;
      } else {
        return false;
      }
    }
    case 32: {
      if (_x_1300.$tag === 32) {
        return true;
      } else {
        return false;
      }
    }
    case 33: {
      if (_x_1300.$tag === 33) {
        return true;
      } else {
        return false;
      }
    }
    case 34: {
      if (_x_1300.$tag === 34) {
        return true;
      } else {
        return false;
      }
    }
    case 35: {
      if (_x_1300.$tag === 35) {
        return true;
      } else {
        return false;
      }
    }
    case 36: {
      if (_x_1300.$tag === 36) {
        return true;
      } else {
        return false;
      }
    }
    case 37: {
      if (_x_1300.$tag === 37) {
        return true;
      } else {
        return false;
      }
    }
    case 38: {
      if (_x_1300.$tag === 38) {
        return true;
      } else {
        return false;
      }
    }
    case 39: {
      if (_x_1300.$tag === 39) {
        return true;
      } else {
        return false;
      }
    }
    case 40: {
      if (_x_1300.$tag === 40) {
        return true;
      } else {
        return false;
      }
    }
    case 41: {
      if (_x_1300.$tag === 41) {
        return true;
      } else {
        return false;
      }
    }
    case 42: {
      if (_x_1300.$tag === 42) {
        return true;
      } else {
        return false;
      }
    }
    case 43: {
      if (_x_1300.$tag === 43) {
        return true;
      } else {
        return false;
      }
    }
    case 44: {
      if (_x_1300.$tag === 44) {
        return true;
      } else {
        return false;
      }
    }
    case 45: {
      if (_x_1300.$tag === 45) {
        return true;
      } else {
        return false;
      }
    }
    case 46: {
      if (_x_1300.$tag === 46) {
        return true;
      } else {
        return false;
      }
    }
    case 47: {
      if (_x_1300.$tag === 47) {
        return true;
      } else {
        return false;
      }
    }
    case 48: {
      if (_x_1300.$tag === 48) {
        return true;
      } else {
        return false;
      }
    }
    case 49: {
      if (_x_1300.$tag === 49) {
        return true;
      } else {
        return false;
      }
    }
    case 50: {
      if (_x_1300.$tag === 50) {
        return true;
      } else {
        return false;
      }
    }
    case 51: {
      if (_x_1300.$tag === 51) {
        return true;
      } else {
        return false;
      }
    }
    case 52: {
      if (_x_1300.$tag === 52) {
        return true;
      } else {
        return false;
      }
    }
    case 53: {
      if (_x_1300.$tag === 53) {
        return true;
      } else {
        return false;
      }
    }
    case 54: {
      if (_x_1300.$tag === 54) {
        return true;
      } else {
        return false;
      }
    }
    case 55: {
      if (_x_1300.$tag === 55) {
        return true;
      } else {
        return false;
      }
    }
    case 56: {
      if (_x_1300.$tag === 56) {
        return true;
      } else {
        return false;
      }
    }
    case 57: {
      if (_x_1300.$tag === 57) {
        return true;
      } else {
        return false;
      }
    }
    case 58: {
      if (_x_1300.$tag === 58) {
        return true;
      } else {
        return false;
      }
    }
    case 59: {
      if (_x_1300.$tag === 59) {
        return true;
      } else {
        return false;
      }
    }
    default: {
      const _Unknown = _x_1299;
      const _$42$x0_1301 = _Unknown._0;
      if (_x_1300.$tag === 60) {
        const _Unknown$2 = _x_1300;
        const _$42$y0_1302 = _Unknown$2._0;
        return _$42$x0_1301 === _$42$y0_1302;
      } else {
        return false;
      }
    }
  }
}
function _M0IP27ZSY22215gdsii8DataTypePC15debug5Debug8to__repr(_x_1265) {
  switch (_x_1265.$tag) {
    case 0: {
      return _M0MPC15debug4Repr4ctor("NoData", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 1: {
      return _M0MPC15debug4Repr4ctor("BitArray", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 2: {
      return _M0MPC15debug4Repr4ctor("Int2", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 3: {
      return _M0MPC15debug4Repr4ctor("Int4", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 4: {
      return _M0MPC15debug4Repr4ctor("Real4", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 5: {
      return _M0MPC15debug4Repr4ctor("Real8", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 6: {
      return _M0MPC15debug4Repr4ctor("AsciiString", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    default: {
      const _Unknown = _x_1265;
      const _$42$arg_1266 = _Unknown._0;
      return _M0MPC15debug4Repr4ctor("Unknown", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([{ _0: undefined, _1: _M0IPC13int3IntPC15debug5Debug8to__repr(_$42$arg_1266) }], 1));
    }
  }
}
function _M0IP27ZSY22215gdsii11DecodeStatePC15debug5Debug8to__repr(_x_1249) {
  switch (_x_1249) {
    case 0: {
      return _M0MPC15debug4Repr4ctor("ExpectHeader", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 1: {
      return _M0MPC15debug4Repr4ctor("ExpectBgnLib", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 2: {
      return _M0MPC15debug4Repr4ctor("InLibHeader", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 3: {
      return _M0MPC15debug4Repr4ctor("InLibBody", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    case 4: {
      return _M0MPC15debug4Repr4ctor("InCell", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
    default: {
      return _M0MPC15debug4Repr4ctor("InElement", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    }
  }
}
function _M0IP27ZSY22215gdsii8GdsErrorPC15debug5Debug8to__repr(_x_1157) {
  switch (_x_1157.$tag) {
    case 19: {
      const _TruncatedHeader = _x_1157;
      const _$42$arg_1158 = _TruncatedHeader._0;
      return _M0MPC15debug4Repr4ctor("TruncatedHeader", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([{ _0: undefined, _1: _M0IPC13int3IntPC15debug5Debug8to__repr(_$42$arg_1158) }], 1));
    }
    case 18: {
      const _InvalidRecordLength = _x_1157;
      const _$42$arg_1159 = _InvalidRecordLength._0;
      return _M0MPC15debug4Repr4ctor("InvalidRecordLength", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([{ _0: undefined, _1: _M0IPC13int3IntPC15debug5Debug8to__repr(_$42$arg_1159) }], 1));
    }
    case 17: {
      const _TruncatedPayload = _x_1157;
      const _$42$arg_1160 = _TruncatedPayload._0;
      const _$42$arg_1161 = _TruncatedPayload._1;
      return _M0MPC15debug4Repr4ctor("TruncatedPayload", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([{ _0: undefined, _1: _M0IPC13int3IntPC15debug5Debug8to__repr(_$42$arg_1160) }, { _0: undefined, _1: _M0IPC13int3IntPC15debug5Debug8to__repr(_$42$arg_1161) }], 2));
    }
    case 16: {
      const _InvalidDataType = _x_1157;
      const _$42$arg_1162 = _InvalidDataType._0;
      return _M0MPC15debug4Repr4ctor("InvalidDataType", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([{ _0: undefined, _1: _M0IPC13int3IntPC15debug5Debug8to__repr(_$42$arg_1162) }], 1));
    }
    case 15: {
      const _UnexpectedRecord = _x_1157;
      const _$42$arg_1163 = _UnexpectedRecord._0;
      return _M0MPC15debug4Repr4ctor("UnexpectedRecord", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([{ _0: undefined, _1: _M0IPC16string6StringPC15debug5Debug8to__repr(_$42$arg_1163) }], 1));
    }
    case 14: {
      const _MissingRequiredRecord = _x_1157;
      const _$42$arg_1164 = _MissingRequiredRecord._0;
      return _M0MPC15debug4Repr4ctor("MissingRequiredRecord", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([{ _0: undefined, _1: _M0IPC16string6StringPC15debug5Debug8to__repr(_$42$arg_1164) }], 1));
    }
    case 13: {
      const _InvalidPayloadLength = _x_1157;
      const _$42$arg_1165 = _InvalidPayloadLength._0;
      return _M0MPC15debug4Repr4ctor("InvalidPayloadLength", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([{ _0: undefined, _1: _M0IPC16string6StringPC15debug5Debug8to__repr(_$42$arg_1165) }], 1));
    }
    case 12: {
      const _InvalidFloat = _x_1157;
      const _$42$arg_1166 = _InvalidFloat._0;
      return _M0MPC15debug4Repr4ctor("InvalidFloat", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([{ _0: undefined, _1: _M0IPC16string6StringPC15debug5Debug8to__repr(_$42$arg_1166) }], 1));
    }
    case 11: {
      const _Real8Overflow = _x_1157;
      const _$42$arg_1167 = _Real8Overflow._0;
      return _M0MPC15debug4Repr4ctor("Real8Overflow", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([{ _0: undefined, _1: _M0IPC16double6DoublePC15debug5Debug8to__repr(_$42$arg_1167) }], 1));
    }
    case 10: {
      const _InvalidAscii = _x_1157;
      const _$42$arg_1168 = _InvalidAscii._0;
      return _M0MPC15debug4Repr4ctor("InvalidAscii", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([{ _0: undefined, _1: _M0IPC16string6StringPC15debug5Debug8to__repr(_$42$arg_1168) }], 1));
    }
    case 9: {
      const _CyclicReference = _x_1157;
      const _$42$arg_1169 = _CyclicReference._0;
      return _M0MPC15debug4Repr4ctor("CyclicReference", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([{ _0: undefined, _1: _M0IPC15array5ArrayPC15debug5Debug8to__reprGsE(_$42$arg_1169) }], 1));
    }
    case 8: {
      const _DanglingReference = _x_1157;
      const _$42$arg_1170 = _DanglingReference._0;
      const _$42$arg_1171 = _DanglingReference._1;
      return _M0MPC15debug4Repr4ctor("DanglingReference", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([{ _0: undefined, _1: _M0IPC16string6StringPC15debug5Debug8to__repr(_$42$arg_1170) }, { _0: undefined, _1: _M0IPC16string6StringPC15debug5Debug8to__repr(_$42$arg_1171) }], 2));
    }
    default: {
      const _InvalidGeometry = _x_1157;
      const _$42$arg_1172 = _InvalidGeometry._0;
      return _M0MPC15debug4Repr4ctor("InvalidGeometry", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([{ _0: undefined, _1: _M0IPC16string6StringPC15debug5Debug8to__repr(_$42$arg_1172) }], 1));
    }
  }
}
function _M0MP27ZSY22215gdsii8GdsError10to__string(self) {
  return _M0FPC15debug10to__stringGRP27ZSY22215gdsii8GdsErrorE(self);
}
function _M0MP27ZSY22215gdsii9Timestamp3new(year, month, day, hour, minute, second) {
  return new _M0TP27ZSY22215gdsii9Timestamp(year, month, day, hour, minute, second);
}
function _M0MP27ZSY22215gdsii5Point3new(x, y) {
  return new _M0TP27ZSY22215gdsii5Point(x, y);
}
function _M0MP27ZSY22215gdsii6PointF3new(x, y) {
  return new _M0TP27ZSY22215gdsii6PointF(x, y);
}
function _M0MP27ZSY22215gdsii4BBox3new(min_x, min_y, max_x, max_y) {
  return new _M0TP27ZSY22215gdsii4BBox(min_x, min_y, max_x, max_y);
}
function _M0MP27ZSY22215gdsii4BBox12from__points(points) {
  if (points.len === 0) {
    return undefined;
  }
  if (0 >= points.len) {
    $panic();
  }
  let min_x = points.buf[0].x;
  if (0 >= points.len) {
    $panic();
  }
  let min_y = points.buf[0].y;
  if (0 >= points.len) {
    $panic();
  }
  let max_x = points.buf[0].x;
  if (0 >= points.len) {
    $panic();
  }
  let max_y = points.buf[0].y;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < points.len) {
      if (i < 0 || i >= points.len) {
        $panic();
      }
      const p = points.buf[i];
      if (p.x < min_x) {
        min_x = p.x;
      }
      if (p.y < min_y) {
        min_y = p.y;
      }
      if (p.x > max_x) {
        max_x = p.x;
      }
      if (p.y > max_y) {
        max_y = p.y;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP27ZSY22215gdsii4BBox(min_x, min_y, max_x, max_y);
}
function _M0MP27ZSY22215gdsii4BBox4area(self) {
  const w = self.max_x - self.min_x;
  const h = self.max_y - self.min_y;
  return w <= 0 || h <= 0 ? 0 : w * h;
}
function _M0MP27ZSY22215gdsii4BBox5union(self, other) {
  return new _M0TP27ZSY22215gdsii4BBox(self.min_x < other.min_x ? self.min_x : other.min_x, self.min_y < other.min_y ? self.min_y : other.min_y, self.max_x > other.max_x ? self.max_x : other.max_x, self.max_y > other.max_y ? self.max_y : other.max_y);
}
function _M0MP27ZSY22215gdsii4BBox8contains(self, p) {
  return p.x >= self.min_x && (p.x <= self.max_x && (p.y >= self.min_y && p.y <= self.max_y));
}
function _M0MP27ZSY22215gdsii6Strans11new_2einner(reflection_x, abs_mag, abs_angle) {
  return new _M0TP27ZSY22215gdsii6Strans(reflection_x, abs_mag, abs_angle);
}
function _M0MP27ZSY22215gdsii6Strans10from__bits(bits) {
  return new _M0TP27ZSY22215gdsii6Strans((bits & 32768) !== 0, (bits & 4) !== 0, (bits & 2) !== 0);
}
function _M0MP27ZSY22215gdsii6Strans8to__bits(self) {
  let bits = 0;
  if (self.reflection_x) {
    bits = bits | 32768;
  }
  if (self.abs_mag) {
    bits = bits | 4;
  }
  if (self.abs_angle) {
    bits = bits | 2;
  }
  return bits;
}
function _M0MP27ZSY22215gdsii16TextPresentation10from__bits(bits) {
  return new _M0TP27ZSY22215gdsii16TextPresentation(bits >> 4 & 3, bits >> 2 & 3, bits & 3);
}
function _M0MP27ZSY22215gdsii16TextPresentation8to__bits(self) {
  return (self.font & 3) << 4 | (self.vertical & 3) << 2 | self.horizontal & 3;
}
function _M0MP27ZSY22215gdsii8Property3new(attr, value) {
  return new _M0TP27ZSY22215gdsii8Property(attr, value);
}
function _M0MP27ZSY22215gdsii8Boundary11new_2einner(layer, datatype, points, elflags, plex, properties) {
  return new _M0TP27ZSY22215gdsii8Boundary(layer, datatype, points, elflags, plex, properties);
}
function _M0MP27ZSY22215gdsii8Boundary3new(layer, datatype, points, elflags$46$opt, plex$46$opt, properties$46$opt) {
  let elflags;
  if (elflags$46$opt.$tag === 1) {
    const _Some = elflags$46$opt;
    elflags = _Some._0;
  } else {
    elflags = undefined;
  }
  let plex;
  if (plex$46$opt.$tag === 1) {
    const _Some = plex$46$opt;
    plex = _Some._0;
  } else {
    plex = undefined;
  }
  let properties;
  if (properties$46$opt === undefined) {
    properties = new _M0TPB5ArrayGRP27ZSY22215gdsii8PropertyE([], 0);
  } else {
    const _Some = properties$46$opt;
    properties = _Some;
  }
  return _M0MP27ZSY22215gdsii8Boundary11new_2einner(layer, datatype, points, elflags, plex, properties);
}
function _M0MP27ZSY22215gdsii8Boundary4rect(layer, datatype, x0, y0, x1, y1) {
  const min_x = x0 < x1 ? x0 : x1;
  const max_x = x0 > x1 ? x0 : x1;
  const min_y = y0 < y1 ? y0 : y1;
  const max_y = y0 > y1 ? y0 : y1;
  return new _M0TP27ZSY22215gdsii8Boundary(layer, datatype, new _M0TPB5ArrayGRP27ZSY22215gdsii5PointE([new _M0TP27ZSY22215gdsii5Point(min_x, min_y), new _M0TP27ZSY22215gdsii5Point(max_x, min_y), new _M0TP27ZSY22215gdsii5Point(max_x, max_y), new _M0TP27ZSY22215gdsii5Point(min_x, max_y), new _M0TP27ZSY22215gdsii5Point(min_x, min_y)], 5), undefined, undefined, new _M0TPB5ArrayGRP27ZSY22215gdsii8PropertyE([], 0));
}
function _M0MP27ZSY22215gdsii4Path11new_2einner(layer, datatype, points, width, path_type, bgn_extn, end_extn, elflags, plex, properties) {
  return new _M0TP27ZSY22215gdsii4Path(layer, datatype, path_type, width, bgn_extn, end_extn, points, elflags, plex, properties);
}
function _M0MP27ZSY22215gdsii4Path3new(layer, datatype, points, width$46$opt, path_type$46$opt, bgn_extn$46$opt, end_extn$46$opt, elflags$46$opt, plex$46$opt, properties$46$opt) {
  let width;
  if (width$46$opt === undefined) {
    width = 0;
  } else {
    const _Some = width$46$opt;
    width = _Some;
  }
  let path_type;
  if (path_type$46$opt === undefined) {
    path_type = 0;
  } else {
    const _Some = path_type$46$opt;
    path_type = _Some;
  }
  let bgn_extn;
  if (bgn_extn$46$opt.$tag === 1) {
    const _Some = bgn_extn$46$opt;
    bgn_extn = _Some._0;
  } else {
    bgn_extn = undefined;
  }
  let end_extn;
  if (end_extn$46$opt.$tag === 1) {
    const _Some = end_extn$46$opt;
    end_extn = _Some._0;
  } else {
    end_extn = undefined;
  }
  let elflags;
  if (elflags$46$opt.$tag === 1) {
    const _Some = elflags$46$opt;
    elflags = _Some._0;
  } else {
    elflags = undefined;
  }
  let plex;
  if (plex$46$opt.$tag === 1) {
    const _Some = plex$46$opt;
    plex = _Some._0;
  } else {
    plex = undefined;
  }
  let properties;
  if (properties$46$opt === undefined) {
    properties = new _M0TPB5ArrayGRP27ZSY22215gdsii8PropertyE([], 0);
  } else {
    const _Some = properties$46$opt;
    properties = _Some;
  }
  return _M0MP27ZSY22215gdsii4Path11new_2einner(layer, datatype, points, width, path_type, bgn_extn, end_extn, elflags, plex, properties);
}
function _M0MP27ZSY22215gdsii4Sref11new_2einner(sname, origin, strans, mag, angle, elflags, plex, properties) {
  return new _M0TP27ZSY22215gdsii4Sref(sname, strans, mag, angle, origin, elflags, plex, properties);
}
function _M0MP27ZSY22215gdsii4Sref3new(sname, origin, strans$46$opt, mag$46$opt, angle$46$opt, elflags$46$opt, plex$46$opt, properties$46$opt) {
  let strans;
  if (strans$46$opt.$tag === 1) {
    const _Some = strans$46$opt;
    strans = _Some._0;
  } else {
    strans = undefined;
  }
  let mag;
  if (mag$46$opt === undefined) {
    mag = _M0DTPC16option6OptionGdE4None__;
  } else {
    const _Some = mag$46$opt;
    mag = _Some;
  }
  let angle;
  if (angle$46$opt === undefined) {
    angle = _M0DTPC16option6OptionGdE4None__;
  } else {
    const _Some = angle$46$opt;
    angle = _Some;
  }
  let elflags;
  if (elflags$46$opt.$tag === 1) {
    const _Some = elflags$46$opt;
    elflags = _Some._0;
  } else {
    elflags = undefined;
  }
  let plex;
  if (plex$46$opt.$tag === 1) {
    const _Some = plex$46$opt;
    plex = _Some._0;
  } else {
    plex = undefined;
  }
  let properties;
  if (properties$46$opt === undefined) {
    properties = new _M0TPB5ArrayGRP27ZSY22215gdsii8PropertyE([], 0);
  } else {
    const _Some = properties$46$opt;
    properties = _Some;
  }
  return _M0MP27ZSY22215gdsii4Sref11new_2einner(sname, origin, strans, mag, angle, elflags, plex, properties);
}
function _M0MP27ZSY22215gdsii4Aref11new_2einner(sname, cols, rows, origin, col_end, row_end, strans, mag, angle, elflags, plex, properties) {
  return new _M0TP27ZSY22215gdsii4Aref(sname, strans, mag, angle, cols, rows, origin, col_end, row_end, elflags, plex, properties);
}
function _M0MP27ZSY22215gdsii4Aref3new(sname, cols, rows, origin, col_end, row_end, strans$46$opt, mag$46$opt, angle$46$opt, elflags$46$opt, plex$46$opt, properties$46$opt) {
  let strans;
  if (strans$46$opt.$tag === 1) {
    const _Some = strans$46$opt;
    strans = _Some._0;
  } else {
    strans = undefined;
  }
  let mag;
  if (mag$46$opt === undefined) {
    mag = _M0DTPC16option6OptionGdE4None__;
  } else {
    const _Some = mag$46$opt;
    mag = _Some;
  }
  let angle;
  if (angle$46$opt === undefined) {
    angle = _M0DTPC16option6OptionGdE4None__;
  } else {
    const _Some = angle$46$opt;
    angle = _Some;
  }
  let elflags;
  if (elflags$46$opt.$tag === 1) {
    const _Some = elflags$46$opt;
    elflags = _Some._0;
  } else {
    elflags = undefined;
  }
  let plex;
  if (plex$46$opt.$tag === 1) {
    const _Some = plex$46$opt;
    plex = _Some._0;
  } else {
    plex = undefined;
  }
  let properties;
  if (properties$46$opt === undefined) {
    properties = new _M0TPB5ArrayGRP27ZSY22215gdsii8PropertyE([], 0);
  } else {
    const _Some = properties$46$opt;
    properties = _Some;
  }
  return _M0MP27ZSY22215gdsii4Aref11new_2einner(sname, cols, rows, origin, col_end, row_end, strans, mag, angle, elflags, plex, properties);
}
function _M0MP27ZSY22215gdsii4Text11new_2einner(layer, texttype, origin, text, presentation, path_type, width, strans, mag, angle, elflags, plex, properties) {
  return new _M0TP27ZSY22215gdsii4Text(layer, texttype, presentation, path_type, width, strans, mag, angle, origin, text, elflags, plex, properties);
}
function _M0MP27ZSY22215gdsii4Text3new(layer, texttype, origin, text, presentation$46$opt, path_type$46$opt, width$46$opt, strans$46$opt, mag$46$opt, angle$46$opt, elflags$46$opt, plex$46$opt, properties$46$opt) {
  let presentation;
  if (presentation$46$opt.$tag === 1) {
    const _Some = presentation$46$opt;
    presentation = _Some._0;
  } else {
    presentation = undefined;
  }
  let path_type;
  if (path_type$46$opt.$tag === 1) {
    const _Some = path_type$46$opt;
    path_type = _Some._0;
  } else {
    path_type = undefined;
  }
  let width;
  if (width$46$opt.$tag === 1) {
    const _Some = width$46$opt;
    width = _Some._0;
  } else {
    width = undefined;
  }
  let strans;
  if (strans$46$opt.$tag === 1) {
    const _Some = strans$46$opt;
    strans = _Some._0;
  } else {
    strans = undefined;
  }
  let mag;
  if (mag$46$opt === undefined) {
    mag = _M0DTPC16option6OptionGdE4None__;
  } else {
    const _Some = mag$46$opt;
    mag = _Some;
  }
  let angle;
  if (angle$46$opt === undefined) {
    angle = _M0DTPC16option6OptionGdE4None__;
  } else {
    const _Some = angle$46$opt;
    angle = _Some;
  }
  let elflags;
  if (elflags$46$opt.$tag === 1) {
    const _Some = elflags$46$opt;
    elflags = _Some._0;
  } else {
    elflags = undefined;
  }
  let plex;
  if (plex$46$opt.$tag === 1) {
    const _Some = plex$46$opt;
    plex = _Some._0;
  } else {
    plex = undefined;
  }
  let properties;
  if (properties$46$opt === undefined) {
    properties = new _M0TPB5ArrayGRP27ZSY22215gdsii8PropertyE([], 0);
  } else {
    const _Some = properties$46$opt;
    properties = _Some;
  }
  return _M0MP27ZSY22215gdsii4Text11new_2einner(layer, texttype, origin, text, presentation, path_type, width, strans, mag, angle, elflags, plex, properties);
}
function _M0MP27ZSY22215gdsii3Box11new_2einner(layer, boxtype, points, elflags, plex, properties) {
  return new _M0TP27ZSY22215gdsii3Box(layer, boxtype, points, elflags, plex, properties);
}
function _M0MP27ZSY22215gdsii3Box3new(layer, boxtype, points, elflags$46$opt, plex$46$opt, properties$46$opt) {
  let elflags;
  if (elflags$46$opt.$tag === 1) {
    const _Some = elflags$46$opt;
    elflags = _Some._0;
  } else {
    elflags = undefined;
  }
  let plex;
  if (plex$46$opt.$tag === 1) {
    const _Some = plex$46$opt;
    plex = _Some._0;
  } else {
    plex = undefined;
  }
  let properties;
  if (properties$46$opt === undefined) {
    properties = new _M0TPB5ArrayGRP27ZSY22215gdsii8PropertyE([], 0);
  } else {
    const _Some = properties$46$opt;
    properties = _Some;
  }
  return _M0MP27ZSY22215gdsii3Box11new_2einner(layer, boxtype, points, elflags, plex, properties);
}
function _M0MP27ZSY22215gdsii4Node11new_2einner(layer, nodetype, points, elflags, plex, properties) {
  return new _M0TP27ZSY22215gdsii4Node(layer, nodetype, points, elflags, plex, properties);
}
function _M0MP27ZSY22215gdsii4Node3new(layer, nodetype, points, elflags$46$opt, plex$46$opt, properties$46$opt) {
  let elflags;
  if (elflags$46$opt.$tag === 1) {
    const _Some = elflags$46$opt;
    elflags = _Some._0;
  } else {
    elflags = undefined;
  }
  let plex;
  if (plex$46$opt.$tag === 1) {
    const _Some = plex$46$opt;
    plex = _Some._0;
  } else {
    plex = undefined;
  }
  let properties;
  if (properties$46$opt === undefined) {
    properties = new _M0TPB5ArrayGRP27ZSY22215gdsii8PropertyE([], 0);
  } else {
    const _Some = properties$46$opt;
    properties = _Some;
  }
  return _M0MP27ZSY22215gdsii4Node11new_2einner(layer, nodetype, points, elflags, plex, properties);
}
function _M0MP27ZSY22215gdsii7GdsCell11new_2einner(name, elements, creation_time, mod_time) {
  return new _M0TP27ZSY22215gdsii7GdsCell(name, creation_time, mod_time, elements);
}
function _M0MP27ZSY22215gdsii7GdsCell3new(name, elements$46$opt, creation_time$46$opt, mod_time$46$opt) {
  let elements;
  if (elements$46$opt === undefined) {
    elements = new _M0TPB5ArrayGRP27ZSY22215gdsii10GdsElementE([], 0);
  } else {
    const _Some = elements$46$opt;
    elements = _Some;
  }
  let creation_time;
  if (creation_time$46$opt === undefined) {
    creation_time = _M0MP27ZSY22215gdsii9Timestamp7defaultN6recordS4694;
  } else {
    const _Some = creation_time$46$opt;
    creation_time = _Some;
  }
  let mod_time;
  if (mod_time$46$opt === undefined) {
    mod_time = _M0MP27ZSY22215gdsii9Timestamp7defaultN6recordS4694;
  } else {
    const _Some = mod_time$46$opt;
    mod_time = _Some;
  }
  return _M0MP27ZSY22215gdsii7GdsCell11new_2einner(name, elements, creation_time, mod_time);
}
function _M0MP27ZSY22215gdsii10GdsLibrary11new_2einner(name, version, user_unit_per_dbu, meters_per_dbu, mod_time, access_time, reflibs, fonts, attrtable, generations, cells) {
  return new _M0TP27ZSY22215gdsii10GdsLibrary(version, name, mod_time, access_time, user_unit_per_dbu, meters_per_dbu, reflibs, fonts, attrtable, generations, cells);
}
function _M0MP27ZSY22215gdsii10GdsLibrary3new(name, version$46$opt, user_unit_per_dbu$46$opt, meters_per_dbu$46$opt, mod_time$46$opt, access_time$46$opt, reflibs$46$opt, fonts$46$opt, attrtable$46$opt, generations$46$opt, cells$46$opt) {
  let version;
  if (version$46$opt === undefined) {
    version = 600;
  } else {
    const _Some = version$46$opt;
    version = _Some;
  }
  let user_unit_per_dbu;
  if (user_unit_per_dbu$46$opt.$tag === 1) {
    const _Some = user_unit_per_dbu$46$opt;
    user_unit_per_dbu = _Some._0;
  } else {
    user_unit_per_dbu = 0.001;
  }
  let meters_per_dbu;
  if (meters_per_dbu$46$opt.$tag === 1) {
    const _Some = meters_per_dbu$46$opt;
    meters_per_dbu = _Some._0;
  } else {
    meters_per_dbu = 1e-009;
  }
  let mod_time;
  if (mod_time$46$opt === undefined) {
    mod_time = _M0MP27ZSY22215gdsii9Timestamp7defaultN6recordS4694;
  } else {
    const _Some = mod_time$46$opt;
    mod_time = _Some;
  }
  let access_time;
  if (access_time$46$opt === undefined) {
    access_time = _M0MP27ZSY22215gdsii9Timestamp7defaultN6recordS4694;
  } else {
    const _Some = access_time$46$opt;
    access_time = _Some;
  }
  let reflibs;
  if (reflibs$46$opt === undefined) {
    reflibs = new _M0TPB5ArrayGsE([], 0);
  } else {
    const _Some = reflibs$46$opt;
    reflibs = _Some;
  }
  let fonts;
  if (fonts$46$opt === undefined) {
    fonts = new _M0TPB5ArrayGsE([], 0);
  } else {
    const _Some = fonts$46$opt;
    fonts = _Some;
  }
  let attrtable;
  if (attrtable$46$opt.$tag === 1) {
    const _Some = attrtable$46$opt;
    attrtable = _Some._0;
  } else {
    attrtable = undefined;
  }
  let generations;
  if (generations$46$opt.$tag === 1) {
    const _Some = generations$46$opt;
    generations = _Some._0;
  } else {
    generations = undefined;
  }
  let cells;
  if (cells$46$opt === undefined) {
    cells = new _M0TPB5ArrayGRP27ZSY22215gdsii7GdsCellE([], 0);
  } else {
    const _Some = cells$46$opt;
    cells = _Some;
  }
  return _M0MP27ZSY22215gdsii10GdsLibrary11new_2einner(name, version, user_unit_per_dbu, meters_per_dbu, mod_time, access_time, reflibs, fonts, attrtable, generations, cells);
}
function _M0FP27ZSY22215gdsii19sample__cmos__nand2() {
  const elems = new _M0TPB5ArrayGRP27ZSY22215gdsii10GdsElementE([new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary4rect(1, 0, -200, 2200, 3800, 4400)), new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary4rect(2, 0, 200, 2600, 3400, 3800)), new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary4rect(2, 0, 200, 600, 3400, 1600)), new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary4rect(4, 0, 50, 450, 3550, 1750)), new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary4rect(5, 0, 50, 2450, 3550, 3950)), new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary4rect(3, 0, 900, 350, 1250, 4050)), new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary4rect(3, 0, 2200, 350, 2550, 4050)), new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary4rect(6, 0, 420, 3100, 620, 3300)), new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary4rect(6, 0, 1620, 3100, 1820, 3300)), new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary4rect(6, 0, 2820, 3100, 3020, 3300)), new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary4rect(6, 0, 420, 1000, 620, 1200)), new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary4rect(6, 0, 2820, 1000, 3020, 1200)), new _M0DTP27ZSY22215gdsii10GdsElement4Path(_M0MP27ZSY22215gdsii4Path3new(7, 0, new _M0TPB5ArrayGRP27ZSY22215gdsii5PointE([_M0MP27ZSY22215gdsii5Point3new(0, 4200), _M0MP27ZSY22215gdsii5Point3new(3600, 4200)], 2), _M0FP27ZSY22215gdsii19sample__cmos__nand2N6constrS4992, _M0FP27ZSY22215gdsii19sample__cmos__nand2N6constrS4993, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, undefined)), new _M0DTP27ZSY22215gdsii10GdsElement4Path(_M0MP27ZSY22215gdsii4Path3new(7, 0, new _M0TPB5ArrayGRP27ZSY22215gdsii5PointE([_M0MP27ZSY22215gdsii5Point3new(0, 200), _M0MP27ZSY22215gdsii5Point3new(3600, 200)], 2), _M0FP27ZSY22215gdsii19sample__cmos__nand2N6constrS4994, _M0FP27ZSY22215gdsii19sample__cmos__nand2N6constrS4995, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, undefined)), new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary4rect(7, 0, 360, 3040, 680, 4200)), new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary4rect(7, 0, 2760, 3040, 3080, 4200)), new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary4rect(7, 0, 1560, 940, 1880, 3360)), new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary4rect(7, 0, 360, 200, 680, 1260)), new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary4rect(8, 0, 1640, 1980, 1800, 2140)), new _M0DTP27ZSY22215gdsii10GdsElement4Path(_M0MP27ZSY22215gdsii4Path3new(9, 0, new _M0TPB5ArrayGRP27ZSY22215gdsii5PointE([_M0MP27ZSY22215gdsii5Point3new(1720, 2060), _M0MP27ZSY22215gdsii5Point3new(3400, 2060), _M0MP27ZSY22215gdsii5Point3new(3400, 2500)], 3), _M0FP27ZSY22215gdsii19sample__cmos__nand2N6constrS4996, _M0FP27ZSY22215gdsii19sample__cmos__nand2N6constrS4997, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, undefined)), new _M0DTP27ZSY22215gdsii10GdsElement4Text(_M0MP27ZSY22215gdsii4Text3new(7, 1, _M0MP27ZSY22215gdsii5Point3new(1800, 4200), "VDD", _M0DTPC16option6OptionGORP27ZSY22215gdsii16TextPresentationE4None__, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGORP27ZSY22215gdsii6StransE4None__, undefined, undefined, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, undefined)), new _M0DTP27ZSY22215gdsii10GdsElement4Text(_M0MP27ZSY22215gdsii4Text3new(7, 1, _M0MP27ZSY22215gdsii5Point3new(1800, 200), "GND", _M0DTPC16option6OptionGORP27ZSY22215gdsii16TextPresentationE4None__, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGORP27ZSY22215gdsii6StransE4None__, undefined, undefined, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, undefined)), new _M0DTP27ZSY22215gdsii10GdsElement4Text(_M0MP27ZSY22215gdsii4Text3new(3, 1, _M0MP27ZSY22215gdsii5Point3new(1075, 2100), "A", _M0DTPC16option6OptionGORP27ZSY22215gdsii16TextPresentationE4None__, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGORP27ZSY22215gdsii6StransE4None__, undefined, undefined, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, undefined)), new _M0DTP27ZSY22215gdsii10GdsElement4Text(_M0MP27ZSY22215gdsii4Text3new(3, 1, _M0MP27ZSY22215gdsii5Point3new(2375, 2100), "B", _M0DTPC16option6OptionGORP27ZSY22215gdsii16TextPresentationE4None__, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGORP27ZSY22215gdsii6StransE4None__, undefined, undefined, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, undefined)), new _M0DTP27ZSY22215gdsii10GdsElement4Text(_M0MP27ZSY22215gdsii4Text3new(9, 1, _M0MP27ZSY22215gdsii5Point3new(3400, 2500), "Y", _M0DTPC16option6OptionGORP27ZSY22215gdsii16TextPresentationE4None__, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGORP27ZSY22215gdsii6StransE4None__, undefined, undefined, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, undefined))], 25);
  return _M0MP27ZSY22215gdsii10GdsLibrary3new("CMOS_NAND2_LIB", undefined, _M0DTPC16option6OptionGdE4None__, _M0DTPC16option6OptionGdE4None__, undefined, undefined, undefined, undefined, _M0DTPC16option6OptionGOsE4None__, _M0DTPC16option6OptionGOiE4None__, new _M0TPB5ArrayGRP27ZSY22215gdsii7GdsCellE([_M0MP27ZSY22215gdsii7GdsCell3new("NAND2_X1", elems, undefined, undefined)], 1));
}
function _M0FP27ZSY22215gdsii17sample__sram__4x4() {
  const via_cell = _M0MP27ZSY22215gdsii7GdsCell3new("VIA_CELL", new _M0TPB5ArrayGRP27ZSY22215gdsii10GdsElementE([new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary4rect(6, 0, 0, 0, 120, 120)), new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary4rect(7, 0, -40, -40, 160, 160))], 2), undefined, undefined);
  const bitcell = _M0MP27ZSY22215gdsii7GdsCell3new("BITCELL", new _M0TPB5ArrayGRP27ZSY22215gdsii10GdsElementE([new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary4rect(1, 0, 0, 0, 1000, 800)), new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary4rect(2, 0, 100, 120, 900, 320)), new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary4rect(2, 0, 100, 480, 900, 680)), new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary4rect(3, 0, 260, 80, 380, 720)), new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary4rect(3, 0, 620, 80, 740, 720)), new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary4rect(7, 0, 0, 360, 1000, 440)), new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary4rect(9, 0, 460, 0, 540, 800)), new _M0DTP27ZSY22215gdsii10GdsElement4Sref(_M0MP27ZSY22215gdsii4Sref3new("VIA_CELL", _M0MP27ZSY22215gdsii5Point3new(140, 160), _M0DTPC16option6OptionGORP27ZSY22215gdsii6StransE4None__, undefined, undefined, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, undefined)), new _M0DTP27ZSY22215gdsii10GdsElement4Sref(_M0MP27ZSY22215gdsii4Sref3new("VIA_CELL", _M0MP27ZSY22215gdsii5Point3new(860, 640), new _M0DTPC16option6OptionGORP27ZSY22215gdsii6StransE4Some(_M0MP27ZSY22215gdsii6Strans11new_2einner(true, false, false)), undefined, _M0FP27ZSY22215gdsii17sample__sram__4x4N6constrS5000, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, undefined))], 9), undefined, undefined);
  const decoder = _M0MP27ZSY22215gdsii7GdsCell3new("ROW_DEC_SLICE", new _M0TPB5ArrayGRP27ZSY22215gdsii10GdsElementE([new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary4rect(2, 0, 0, 80, 600, 720)), new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary4rect(3, 0, 220, 40, 340, 760)), new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary4rect(7, 0, 100, 340, 700, 460)), new _M0DTP27ZSY22215gdsii10GdsElement4Text(_M0MP27ZSY22215gdsii4Text3new(7, 1, _M0MP27ZSY22215gdsii5Point3new(150, 400), "WL_DRV", _M0DTPC16option6OptionGORP27ZSY22215gdsii16TextPresentationE4None__, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGORP27ZSY22215gdsii6StransE4None__, undefined, undefined, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, undefined))], 4), undefined, undefined);
  const top = _M0MP27ZSY22215gdsii7GdsCell3new("SRAM_4X4_TOP", new _M0TPB5ArrayGRP27ZSY22215gdsii10GdsElementE([new _M0DTP27ZSY22215gdsii10GdsElement4Aref(_M0MP27ZSY22215gdsii4Aref3new("BITCELL", 4, 4, _M0MP27ZSY22215gdsii5Point3new(1000, 0), _M0MP27ZSY22215gdsii5Point3new(5000, 0), _M0MP27ZSY22215gdsii5Point3new(1000, 3200), _M0DTPC16option6OptionGORP27ZSY22215gdsii6StransE4None__, undefined, undefined, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, undefined)), new _M0DTP27ZSY22215gdsii10GdsElement4Sref(_M0MP27ZSY22215gdsii4Sref3new("ROW_DEC_SLICE", _M0MP27ZSY22215gdsii5Point3new(0, 0), _M0DTPC16option6OptionGORP27ZSY22215gdsii6StransE4None__, undefined, undefined, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, undefined)), new _M0DTP27ZSY22215gdsii10GdsElement4Sref(_M0MP27ZSY22215gdsii4Sref3new("ROW_DEC_SLICE", _M0MP27ZSY22215gdsii5Point3new(0, 1600), new _M0DTPC16option6OptionGORP27ZSY22215gdsii6StransE4Some(_M0MP27ZSY22215gdsii6Strans11new_2einner(true, false, false)), undefined, undefined, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, undefined)), new _M0DTP27ZSY22215gdsii10GdsElement4Sref(_M0MP27ZSY22215gdsii4Sref3new("ROW_DEC_SLICE", _M0MP27ZSY22215gdsii5Point3new(0, 1600), _M0DTPC16option6OptionGORP27ZSY22215gdsii6StransE4None__, undefined, undefined, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, undefined)), new _M0DTP27ZSY22215gdsii10GdsElement4Sref(_M0MP27ZSY22215gdsii4Sref3new("ROW_DEC_SLICE", _M0MP27ZSY22215gdsii5Point3new(0, 3200), new _M0DTPC16option6OptionGORP27ZSY22215gdsii6StransE4Some(_M0MP27ZSY22215gdsii6Strans11new_2einner(true, false, false)), undefined, undefined, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, undefined)), new _M0DTP27ZSY22215gdsii10GdsElement4Path(_M0MP27ZSY22215gdsii4Path3new(9, 0, new _M0TPB5ArrayGRP27ZSY22215gdsii5PointE([_M0MP27ZSY22215gdsii5Point3new(-200, -300), _M0MP27ZSY22215gdsii5Point3new(5200, -300), _M0MP27ZSY22215gdsii5Point3new(5200, 3500), _M0MP27ZSY22215gdsii5Point3new(-200, 3500), _M0MP27ZSY22215gdsii5Point3new(-200, -300)], 5), _M0FP27ZSY22215gdsii17sample__sram__4x4N6constrS5001, _M0FP27ZSY22215gdsii17sample__sram__4x4N6constrS5002, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, undefined)), new _M0DTP27ZSY22215gdsii10GdsElement4Text(_M0MP27ZSY22215gdsii4Text3new(9, 1, _M0MP27ZSY22215gdsii5Point3new(2600, 3500), "SRAM_4X4_MACRO", _M0DTPC16option6OptionGORP27ZSY22215gdsii16TextPresentationE4None__, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGORP27ZSY22215gdsii6StransE4None__, undefined, undefined, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, undefined))], 7), undefined, undefined);
  return _M0MP27ZSY22215gdsii10GdsLibrary3new("SRAM_4X4_LIB", undefined, _M0DTPC16option6OptionGdE4None__, _M0DTPC16option6OptionGdE4None__, undefined, undefined, undefined, undefined, _M0DTPC16option6OptionGOsE4None__, _M0DTPC16option6OptionGOiE4None__, new _M0TPB5ArrayGRP27ZSY22215gdsii7GdsCellE([via_cell, bitcell, decoder, top], 4));
}
function _M0FP27ZSY22215gdsii25round__shift__right__even(val, shift) {
  if (shift <= 0) {
    return BigInt.asUintN(64, val << BigInt(-shift & 63));
  }
  if (shift >= 64) {
    return 0n;
  }
  const q = BigInt.asUintN(64, BigInt.asUintN(64, val) >> BigInt(shift & 63));
  const half = BigInt.asUintN(64, 1n << BigInt(shift - 1 & 63));
  const mask = BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(shift & 63)) - 1n);
  const rem = BigInt.asUintN(64, val & mask);
  return BigInt.asUintN(64, rem) > BigInt.asUintN(64, half) || BigInt.asUintN(64, rem) === BigInt.asUintN(64, half) && BigInt.asUintN(64, BigInt.asUintN(64, q & 1n)) === BigInt.asUintN(64, 1n) ? BigInt.asUintN(64, q + 1n) : q;
}
function _M0FP27ZSY22215gdsii18encode__real8__u64(value) {
  if (!(value >= _M0FPB18double__min__value && value <= _M0FPB18double__max__value)) {
    return new _M0DTPC16result6ResultGmRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error41ZSY2221_2fgdsii_2eGdsError_2eInvalidFloat("Cannot encode non-finite Double into GDSII REAL8"));
  }
  if (value === 0) {
    return new _M0DTPC16result6ResultGmRP27ZSY22215gdsii8GdsErrorE2Ok(0n);
  }
  const bits = $f64_reinterpret_i64(value);
  const sign = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, bits) >> BigInt(63 & 63)) & 1n);
  const ieee_exp = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, bits) >> BigInt(52 & 63)) & 2047n))) | 0;
  const frac = BigInt.asUintN(64, bits & 4503599627370495n);
  let exp2 = 0;
  let sig = 0n;
  if (ieee_exp === 0) {
    const msb = 63 - $i64_clz(frac) | 0;
    sig = BigInt.asUintN(64, frac << BigInt(52 - msb & 63));
    exp2 = msb - 1074 | 0;
  } else {
    sig = BigInt.asUintN(64, 4503599627370496n | frac);
    exp2 = ieee_exp - 1023 | 0;
  }
  const k = exp2 + 1 | 0;
  const rem = ((k % 4 | 0) + 4 | 0) % 4 | 0;
  let e;
  let sr;
  _L: {
    if (rem === 0) {
      e = k / 4 | 0;
      sr = 0;
      break _L;
    } else {
      e = ((k - rem | 0) / 4 | 0) + 1 | 0;
      sr = 4 - rem | 0;
      break _L;
    }
  }
  const e_ibm = e + 64 | 0;
  if (e_ibm > 127) {
    return new _M0DTPC16result6ResultGmRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error42ZSY2221_2fgdsii_2eGdsError_2eReal8Overflow(value));
  }
  let mant = BigInt.asUintN(64, sig << BigInt(3 - sr & 63));
  if (e_ibm < 0) {
    const shift_down = Math.imul(4, -e_ibm | 0) | 0;
    if (shift_down >= 57) {
      return new _M0DTPC16result6ResultGmRP27ZSY22215gdsii8GdsErrorE2Ok(0n);
    }
    mant = _M0FP27ZSY22215gdsii25round__shift__right__even(mant, shift_down);
    if (BigInt.asUintN(64, mant) === BigInt.asUintN(64, 0n)) {
      return new _M0DTPC16result6ResultGmRP27ZSY22215gdsii8GdsErrorE2Ok(0n);
    }
    return new _M0DTPC16result6ResultGmRP27ZSY22215gdsii8GdsErrorE2Ok(BigInt.asUintN(64, BigInt.asUintN(64, sign << BigInt(63 & 63)) | mant));
  }
  return new _M0DTPC16result6ResultGmRP27ZSY22215gdsii8GdsErrorE2Ok(BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, sign << BigInt(63 & 63)) | BigInt.asUintN(64, BigInt.asUintN(64, BigInt(e_ibm)) << BigInt(56 & 63))) | mant));
}
function _M0MP27ZSY22215gdsii10RecordType8to__code(self) {
  switch (self.$tag) {
    case 0: {
      return 0;
    }
    case 1: {
      return 1;
    }
    case 2: {
      return 2;
    }
    case 3: {
      return 3;
    }
    case 4: {
      return 4;
    }
    case 5: {
      return 5;
    }
    case 6: {
      return 6;
    }
    case 7: {
      return 7;
    }
    case 8: {
      return 8;
    }
    case 9: {
      return 9;
    }
    case 10: {
      return 10;
    }
    case 11: {
      return 11;
    }
    case 12: {
      return 12;
    }
    case 13: {
      return 13;
    }
    case 14: {
      return 14;
    }
    case 15: {
      return 15;
    }
    case 16: {
      return 16;
    }
    case 17: {
      return 17;
    }
    case 18: {
      return 18;
    }
    case 19: {
      return 19;
    }
    case 20: {
      return 20;
    }
    case 21: {
      return 21;
    }
    case 22: {
      return 22;
    }
    case 23: {
      return 23;
    }
    case 24: {
      return 24;
    }
    case 25: {
      return 25;
    }
    case 26: {
      return 26;
    }
    case 27: {
      return 27;
    }
    case 28: {
      return 28;
    }
    case 29: {
      return 29;
    }
    case 30: {
      return 30;
    }
    case 31: {
      return 31;
    }
    case 32: {
      return 32;
    }
    case 33: {
      return 33;
    }
    case 34: {
      return 34;
    }
    case 35: {
      return 35;
    }
    case 36: {
      return 36;
    }
    case 37: {
      return 37;
    }
    case 38: {
      return 38;
    }
    case 39: {
      return 39;
    }
    case 40: {
      return 40;
    }
    case 41: {
      return 41;
    }
    case 42: {
      return 42;
    }
    case 43: {
      return 43;
    }
    case 44: {
      return 44;
    }
    case 45: {
      return 45;
    }
    case 46: {
      return 46;
    }
    case 47: {
      return 47;
    }
    case 48: {
      return 48;
    }
    case 49: {
      return 49;
    }
    case 50: {
      return 50;
    }
    case 51: {
      return 51;
    }
    case 52: {
      return 52;
    }
    case 53: {
      return 53;
    }
    case 54: {
      return 54;
    }
    case 55: {
      return 55;
    }
    case 56: {
      return 56;
    }
    case 57: {
      return 57;
    }
    case 58: {
      return 58;
    }
    case 59: {
      return 59;
    }
    default: {
      const _Unknown = self;
      return _Unknown._0;
    }
  }
}
function _M0FP27ZSY22215gdsii14encode__record(buf, record_type, payload) {
  let dt_code;
  let body_len;
  _L: {
    switch (payload.$tag) {
      case 0: {
        dt_code = 0;
        body_len = 0;
        break _L;
      }
      case 1: {
        dt_code = 1;
        body_len = 2;
        break _L;
      }
      case 2: {
        const _Int2s = payload;
        const _xs = _Int2s._0;
        dt_code = 2;
        body_len = Math.imul(_xs.len, 2) | 0;
        break _L;
      }
      case 3: {
        const _Int4s = payload;
        const _xs$2 = _Int4s._0;
        dt_code = 3;
        body_len = Math.imul(_xs$2.len, 4) | 0;
        break _L;
      }
      case 4: {
        const _Real8s = payload;
        const _xs$3 = _Real8s._0;
        dt_code = 5;
        body_len = Math.imul(_xs$3.len, 8) | 0;
        break _L;
      }
      default: {
        const _Ascii = payload;
        const _s = _Ascii._0;
        const n = _s.length;
        const padded = (n % 2 | 0) === 1 ? n + 1 | 0 : n;
        dt_code = 6;
        body_len = padded;
        break _L;
      }
    }
  }
  const total_len = 4 + body_len | 0;
  if (total_len > 65535) {
    return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error48ZSY2221_2fgdsii_2eGdsError_2eInvalidRecordLength(total_len));
  }
  _M0MPC16buffer6Buffer17write__uint16__be(buf, total_len & 65535);
  _M0MPC16buffer6Buffer11write__byte(buf, _M0MP27ZSY22215gdsii10RecordType8to__code(record_type) & 255);
  _M0MPC16buffer6Buffer11write__byte(buf, dt_code & 255);
  switch (payload.$tag) {
    case 0: {
      return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
    }
    case 1: {
      const _BitArray = payload;
      const _bits = _BitArray._0;
      return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(_M0MPC16buffer6Buffer17write__uint16__be(buf, _bits & 65535));
    }
    case 2: {
      const _Int2s = payload;
      const _xs = _Int2s._0;
      const _bind = _xs.len;
      const _bind$2 = _xs.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind) {
          const x = _bind$2[_];
          _M0MPC16buffer6Buffer11write__byte(buf, x >> 8 & 255);
          _M0MPC16buffer6Buffer11write__byte(buf, x & 255);
          _tmp = _ + 1 | 0;
          continue;
        } else {
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
        }
      }
    }
    case 3: {
      const _Int4s = payload;
      const _xs$2 = _Int4s._0;
      const _bind$3 = _xs$2.len;
      const _bind$4 = _xs$2.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$3) {
          const x = _bind$4[_];
          _M0MPC16buffer6Buffer14write__int__be(buf, x);
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
        }
      }
    }
    case 4: {
      const _Real8s = payload;
      const _xs$3 = _Real8s._0;
      const _bind$5 = _xs$3.len;
      const _bind$6 = _xs$3.buf;
      let _tmp$3 = 0;
      while (true) {
        const _ = _tmp$3;
        if (_ < _bind$5) {
          const x = _bind$6[_];
          const _bind$7 = _M0FP27ZSY22215gdsii18encode__real8__u64(x);
          let _tmp$4;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$4 = _ok._0;
          } else {
            return _bind$7;
          }
          _M0MPC16buffer6Buffer17write__uint64__be(buf, _tmp$4);
          _tmp$3 = _ + 1 | 0;
          continue;
        } else {
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
        }
      }
    }
    default: {
      const _Ascii = payload;
      const _s = _Ascii._0;
      const _bind$7 = _s.length;
      let _tmp$4 = 0;
      while (true) {
        const _string_index = _tmp$4;
        if (_string_index < _bind$7) {
          let _decoded_next_string_index;
          let _decoded_char;
          _L$2: {
            const _bind$8 = _s.charCodeAt(_string_index);
            if (_bind$8 >= 55296 && _bind$8 <= 56319 && (_string_index + 1 | 0) < _bind$7) {
              const _bind$9 = _s.charCodeAt(_string_index + 1 | 0);
              if (_bind$9 >= 56320 && _bind$9 <= 57343) {
                const _tmp$5 = _string_index + 2 | 0;
                const _p = (((Math.imul(_bind$8 - 55296 | 0, 1024) | 0) + _bind$9 | 0) - 56320 | 0) + 65536 | 0;
                _decoded_next_string_index = _tmp$5;
                _decoded_char = _p;
                break _L$2;
              } else {
                const _tmp$5 = _string_index + 1 | 0;
                const _p = _bind$8;
                _decoded_next_string_index = _tmp$5;
                _decoded_char = _p;
                break _L$2;
              }
            } else {
              const _tmp$5 = _string_index + 1 | 0;
              const _p = _bind$8;
              _decoded_next_string_index = _tmp$5;
              _decoded_char = _p;
              break _L$2;
            }
          }
          const code = _decoded_char;
          if (code > 127) {
            return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error41ZSY2221_2fgdsii_2eGdsError_2eInvalidAscii(`Non-ASCII character in GDSII string: ${_s}`));
          }
          _M0MPC16buffer6Buffer11write__byte(buf, code & 255);
          _tmp$4 = _decoded_next_string_index;
          continue;
        } else {
          break;
        }
      }
      return (_s.length % 2 | 0) === 1 ? new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(_M0MPC16buffer6Buffer11write__byte(buf, 0)) : new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
    }
  }
}
function _M0FP27ZSY22215gdsii22encode__common__prefix(buf, elflags, plex) {
  if (elflags === undefined) {
  } else {
    const _Some = elflags;
    const _flags = _Some;
    const _bind = _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType7ElFlags__, new _M0DTP27ZSY22215gdsii13RecordPayload8BitArray(_flags));
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  if (plex === undefined) {
    return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
  } else {
    const _Some = plex;
    const _p = _Some;
    return _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType4Plex__, new _M0DTP27ZSY22215gdsii13RecordPayload5Int4s(new _M0TPB5ArrayGiE([_p], 1)));
  }
}
function _M0FP27ZSY22215gdsii18encode__properties(buf, properties) {
  const _bind = properties.len;
  const _bind$2 = properties.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const prop = _bind$2[_];
      const _bind$3 = _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType8PropAttr__, new _M0DTP27ZSY22215gdsii13RecordPayload5Int2s(new _M0TPB5ArrayGiE([prop.attr], 1)));
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType9PropValue__, new _M0DTP27ZSY22215gdsii13RecordPayload5Ascii(prop.value));
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
}
function _M0FP27ZSY22215gdsii26encode__transform__records(buf, strans, mag, angle) {
  if (strans === undefined) {
  } else {
    const _Some = strans;
    const _st = _Some;
    const _bind = _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType6Strans__, new _M0DTP27ZSY22215gdsii13RecordPayload8BitArray(_M0MP27ZSY22215gdsii6Strans8to__bits(_st)));
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  if (mag.$tag === 1) {
    const _Some = mag;
    const _m = _Some._0;
    if (!(_m >= _M0FPB18double__min__value && _m <= _M0FPB18double__max__value) || _m <= 0) {
      return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error41ZSY2221_2fgdsii_2eGdsError_2eInvalidFloat(`Magnification must be finite and positive, got ${String(_m)}`));
    }
    const _bind = _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType3Mag__, new _M0DTP27ZSY22215gdsii13RecordPayload6Real8s(new _M0TPB5ArrayGdE([_m], 1)));
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  if (angle.$tag === 1) {
    const _Some = angle;
    const _a = _Some._0;
    if (!(_a >= _M0FPB18double__min__value && _a <= _M0FPB18double__max__value)) {
      return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error41ZSY2221_2fgdsii_2eGdsError_2eInvalidFloat(`Rotation angle must be finite, got ${String(_a)}`));
    }
    return _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType5Angle__, new _M0DTP27ZSY22215gdsii13RecordPayload6Real8s(new _M0TPB5ArrayGdE([_a], 1)));
  } else {
    return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
  }
}
function _M0FP27ZSY22215gdsii18encode__xy__points(buf, points, ctx) {
  if (points.len === 0) {
    return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error44ZSY2221_2fgdsii_2eGdsError_2eInvalidGeometry(`${ctx} has empty XY coordinate list`));
  }
  let idx = 0;
  while (true) {
    if (idx < points.len) {
      const end = (idx + 8191 | 0) < points.len ? idx + 8191 | 0 : points.len;
      const coords = _M0MPC15array5Array13Array_2einnerGiE(Math.imul(end - idx | 0, 2) | 0);
      let _tmp = idx;
      while (true) {
        const i = _tmp;
        if (i < end) {
          if (i < 0 || i >= points.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGiE(coords, points.buf[i].x);
          if (i < 0 || i >= points.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGiE(coords, points.buf[i].y);
          _tmp = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind = _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType2Xy__, new _M0DTP27ZSY22215gdsii13RecordPayload5Int4s(coords));
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _ok._0;
      } else {
        return _bind;
      }
      idx = end;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
}
function _M0FP27ZSY22215gdsii15encode__element(buf, elem) {
  switch (elem.$tag) {
    case 0: {
      const _Boundary = elem;
      const _b = _Boundary._0;
      const _bind = _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType8Boundary__, _M0DTP27ZSY22215gdsii13RecordPayload5Empty__);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _ok._0;
      } else {
        return _bind;
      }
      const _bind$2 = _M0FP27ZSY22215gdsii22encode__common__prefix(buf, _b.elflags, _b.plex);
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _ok._0;
      } else {
        return _bind$2;
      }
      const _bind$3 = _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType5Layer__, new _M0DTP27ZSY22215gdsii13RecordPayload5Int2s(new _M0TPB5ArrayGiE([_b.layer], 1)));
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType8Datatype__, new _M0DTP27ZSY22215gdsii13RecordPayload5Int2s(new _M0TPB5ArrayGiE([_b.datatype], 1)));
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP27ZSY22215gdsii18encode__xy__points(buf, _b.points, "BOUNDARY");
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP27ZSY22215gdsii18encode__properties(buf, _b.properties);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      return _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType5EndEl__, _M0DTP27ZSY22215gdsii13RecordPayload5Empty__);
    }
    case 1: {
      const _Path = elem;
      const _p = _Path._0;
      const _bind$7 = _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType4Path__, _M0DTP27ZSY22215gdsii13RecordPayload5Empty__);
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _ok._0;
      } else {
        return _bind$7;
      }
      const _bind$8 = _M0FP27ZSY22215gdsii22encode__common__prefix(buf, _p.elflags, _p.plex);
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _ok._0;
      } else {
        return _bind$8;
      }
      const _bind$9 = _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType5Layer__, new _M0DTP27ZSY22215gdsii13RecordPayload5Int2s(new _M0TPB5ArrayGiE([_p.layer], 1)));
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _ok._0;
      } else {
        return _bind$9;
      }
      const _bind$10 = _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType8Datatype__, new _M0DTP27ZSY22215gdsii13RecordPayload5Int2s(new _M0TPB5ArrayGiE([_p.datatype], 1)));
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        _ok._0;
      } else {
        return _bind$10;
      }
      _L: {
        _L$2: {
          if (_p.path_type !== 0) {
            break _L$2;
          } else {
            const _bind$11 = _p.bgn_extn;
            if (_bind$11 === undefined) {
              const _bind$12 = _p.end_extn;
              if (_bind$12 === undefined) {
              } else {
                break _L$2;
              }
            } else {
              break _L$2;
            }
          }
          break _L;
        }
        const _bind$11 = _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType8PathType__, new _M0DTP27ZSY22215gdsii13RecordPayload5Int2s(new _M0TPB5ArrayGiE([_p.path_type], 1)));
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _ok._0;
        } else {
          return _bind$11;
        }
      }
      if (_p.width !== 0) {
        const _bind$11 = _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType5Width__, new _M0DTP27ZSY22215gdsii13RecordPayload5Int4s(new _M0TPB5ArrayGiE([_p.width], 1)));
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _ok._0;
        } else {
          return _bind$11;
        }
      }
      const _bind$11 = _p.bgn_extn;
      if (_bind$11 === undefined) {
      } else {
        const _Some = _bind$11;
        const _be = _Some;
        const _bind$12 = _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType7BgnExtn__, new _M0DTP27ZSY22215gdsii13RecordPayload5Int4s(new _M0TPB5ArrayGiE([_be], 1)));
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _ok._0;
        } else {
          return _bind$12;
        }
      }
      const _bind$12 = _p.end_extn;
      if (_bind$12 === undefined) {
      } else {
        const _Some = _bind$12;
        const _ee = _Some;
        const _bind$13 = _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType7EndExtn__, new _M0DTP27ZSY22215gdsii13RecordPayload5Int4s(new _M0TPB5ArrayGiE([_ee], 1)));
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _ok._0;
        } else {
          return _bind$13;
        }
      }
      const _bind$13 = _M0FP27ZSY22215gdsii18encode__xy__points(buf, _p.points, "PATH");
      if (_bind$13.$tag === 1) {
        const _ok = _bind$13;
        _ok._0;
      } else {
        return _bind$13;
      }
      const _bind$14 = _M0FP27ZSY22215gdsii18encode__properties(buf, _p.properties);
      if (_bind$14.$tag === 1) {
        const _ok = _bind$14;
        _ok._0;
      } else {
        return _bind$14;
      }
      return _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType5EndEl__, _M0DTP27ZSY22215gdsii13RecordPayload5Empty__);
    }
    case 2: {
      const _Sref = elem;
      const _s = _Sref._0;
      const _bind$15 = _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType4Sref__, _M0DTP27ZSY22215gdsii13RecordPayload5Empty__);
      if (_bind$15.$tag === 1) {
        const _ok = _bind$15;
        _ok._0;
      } else {
        return _bind$15;
      }
      const _bind$16 = _M0FP27ZSY22215gdsii22encode__common__prefix(buf, _s.elflags, _s.plex);
      if (_bind$16.$tag === 1) {
        const _ok = _bind$16;
        _ok._0;
      } else {
        return _bind$16;
      }
      const _bind$17 = _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType5Sname__, new _M0DTP27ZSY22215gdsii13RecordPayload5Ascii(_s.sname));
      if (_bind$17.$tag === 1) {
        const _ok = _bind$17;
        _ok._0;
      } else {
        return _bind$17;
      }
      const _bind$18 = _M0FP27ZSY22215gdsii26encode__transform__records(buf, _s.strans, _s.mag, _s.angle);
      if (_bind$18.$tag === 1) {
        const _ok = _bind$18;
        _ok._0;
      } else {
        return _bind$18;
      }
      const _bind$19 = _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType2Xy__, new _M0DTP27ZSY22215gdsii13RecordPayload5Int4s(new _M0TPB5ArrayGiE([_s.origin.x, _s.origin.y], 2)));
      if (_bind$19.$tag === 1) {
        const _ok = _bind$19;
        _ok._0;
      } else {
        return _bind$19;
      }
      const _bind$20 = _M0FP27ZSY22215gdsii18encode__properties(buf, _s.properties);
      if (_bind$20.$tag === 1) {
        const _ok = _bind$20;
        _ok._0;
      } else {
        return _bind$20;
      }
      return _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType5EndEl__, _M0DTP27ZSY22215gdsii13RecordPayload5Empty__);
    }
    case 3: {
      const _Aref = elem;
      const _a = _Aref._0;
      const _bind$21 = _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType4Aref__, _M0DTP27ZSY22215gdsii13RecordPayload5Empty__);
      if (_bind$21.$tag === 1) {
        const _ok = _bind$21;
        _ok._0;
      } else {
        return _bind$21;
      }
      const _bind$22 = _M0FP27ZSY22215gdsii22encode__common__prefix(buf, _a.elflags, _a.plex);
      if (_bind$22.$tag === 1) {
        const _ok = _bind$22;
        _ok._0;
      } else {
        return _bind$22;
      }
      const _bind$23 = _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType5Sname__, new _M0DTP27ZSY22215gdsii13RecordPayload5Ascii(_a.sname));
      if (_bind$23.$tag === 1) {
        const _ok = _bind$23;
        _ok._0;
      } else {
        return _bind$23;
      }
      const _bind$24 = _M0FP27ZSY22215gdsii26encode__transform__records(buf, _a.strans, _a.mag, _a.angle);
      if (_bind$24.$tag === 1) {
        const _ok = _bind$24;
        _ok._0;
      } else {
        return _bind$24;
      }
      const _bind$25 = _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType6ColRow__, new _M0DTP27ZSY22215gdsii13RecordPayload5Int2s(new _M0TPB5ArrayGiE([_a.cols, _a.rows], 2)));
      if (_bind$25.$tag === 1) {
        const _ok = _bind$25;
        _ok._0;
      } else {
        return _bind$25;
      }
      const _bind$26 = _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType2Xy__, new _M0DTP27ZSY22215gdsii13RecordPayload5Int4s(new _M0TPB5ArrayGiE([_a.origin.x, _a.origin.y, _a.col_end.x, _a.col_end.y, _a.row_end.x, _a.row_end.y], 6)));
      if (_bind$26.$tag === 1) {
        const _ok = _bind$26;
        _ok._0;
      } else {
        return _bind$26;
      }
      const _bind$27 = _M0FP27ZSY22215gdsii18encode__properties(buf, _a.properties);
      if (_bind$27.$tag === 1) {
        const _ok = _bind$27;
        _ok._0;
      } else {
        return _bind$27;
      }
      return _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType5EndEl__, _M0DTP27ZSY22215gdsii13RecordPayload5Empty__);
    }
    case 4: {
      const _Text = elem;
      const _t = _Text._0;
      const _bind$28 = _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType4Text__, _M0DTP27ZSY22215gdsii13RecordPayload5Empty__);
      if (_bind$28.$tag === 1) {
        const _ok = _bind$28;
        _ok._0;
      } else {
        return _bind$28;
      }
      const _bind$29 = _M0FP27ZSY22215gdsii22encode__common__prefix(buf, _t.elflags, _t.plex);
      if (_bind$29.$tag === 1) {
        const _ok = _bind$29;
        _ok._0;
      } else {
        return _bind$29;
      }
      const _bind$30 = _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType5Layer__, new _M0DTP27ZSY22215gdsii13RecordPayload5Int2s(new _M0TPB5ArrayGiE([_t.layer], 1)));
      if (_bind$30.$tag === 1) {
        const _ok = _bind$30;
        _ok._0;
      } else {
        return _bind$30;
      }
      const _bind$31 = _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType8TextType__, new _M0DTP27ZSY22215gdsii13RecordPayload5Int2s(new _M0TPB5ArrayGiE([_t.texttype], 1)));
      if (_bind$31.$tag === 1) {
        const _ok = _bind$31;
        _ok._0;
      } else {
        return _bind$31;
      }
      const _bind$32 = _t.presentation;
      if (_bind$32 === undefined) {
      } else {
        const _Some = _bind$32;
        const _pres = _Some;
        const _bind$33 = _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType12Presentation__, new _M0DTP27ZSY22215gdsii13RecordPayload8BitArray(_M0MP27ZSY22215gdsii16TextPresentation8to__bits(_pres)));
        if (_bind$33.$tag === 1) {
          const _ok = _bind$33;
          _ok._0;
        } else {
          return _bind$33;
        }
      }
      const _bind$33 = _t.path_type;
      if (_bind$33 === undefined) {
      } else {
        const _Some = _bind$33;
        const _pt = _Some;
        const _bind$34 = _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType8PathType__, new _M0DTP27ZSY22215gdsii13RecordPayload5Int2s(new _M0TPB5ArrayGiE([_pt], 1)));
        if (_bind$34.$tag === 1) {
          const _ok = _bind$34;
          _ok._0;
        } else {
          return _bind$34;
        }
      }
      const _bind$34 = _t.width;
      if (_bind$34 === undefined) {
      } else {
        const _Some = _bind$34;
        const _w = _Some;
        const _bind$35 = _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType5Width__, new _M0DTP27ZSY22215gdsii13RecordPayload5Int4s(new _M0TPB5ArrayGiE([_w], 1)));
        if (_bind$35.$tag === 1) {
          const _ok = _bind$35;
          _ok._0;
        } else {
          return _bind$35;
        }
      }
      const _bind$35 = _M0FP27ZSY22215gdsii26encode__transform__records(buf, _t.strans, _t.mag, _t.angle);
      if (_bind$35.$tag === 1) {
        const _ok = _bind$35;
        _ok._0;
      } else {
        return _bind$35;
      }
      const _bind$36 = _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType2Xy__, new _M0DTP27ZSY22215gdsii13RecordPayload5Int4s(new _M0TPB5ArrayGiE([_t.origin.x, _t.origin.y], 2)));
      if (_bind$36.$tag === 1) {
        const _ok = _bind$36;
        _ok._0;
      } else {
        return _bind$36;
      }
      const _bind$37 = _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType14AsciiStringRec__, new _M0DTP27ZSY22215gdsii13RecordPayload5Ascii(_t.text));
      if (_bind$37.$tag === 1) {
        const _ok = _bind$37;
        _ok._0;
      } else {
        return _bind$37;
      }
      const _bind$38 = _M0FP27ZSY22215gdsii18encode__properties(buf, _t.properties);
      if (_bind$38.$tag === 1) {
        const _ok = _bind$38;
        _ok._0;
      } else {
        return _bind$38;
      }
      return _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType5EndEl__, _M0DTP27ZSY22215gdsii13RecordPayload5Empty__);
    }
    case 5: {
      const _Box = elem;
      const _bx = _Box._0;
      const _bind$39 = _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType3Box__, _M0DTP27ZSY22215gdsii13RecordPayload5Empty__);
      if (_bind$39.$tag === 1) {
        const _ok = _bind$39;
        _ok._0;
      } else {
        return _bind$39;
      }
      const _bind$40 = _M0FP27ZSY22215gdsii22encode__common__prefix(buf, _bx.elflags, _bx.plex);
      if (_bind$40.$tag === 1) {
        const _ok = _bind$40;
        _ok._0;
      } else {
        return _bind$40;
      }
      const _bind$41 = _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType5Layer__, new _M0DTP27ZSY22215gdsii13RecordPayload5Int2s(new _M0TPB5ArrayGiE([_bx.layer], 1)));
      if (_bind$41.$tag === 1) {
        const _ok = _bind$41;
        _ok._0;
      } else {
        return _bind$41;
      }
      const _bind$42 = _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType7BoxType__, new _M0DTP27ZSY22215gdsii13RecordPayload5Int2s(new _M0TPB5ArrayGiE([_bx.boxtype], 1)));
      if (_bind$42.$tag === 1) {
        const _ok = _bind$42;
        _ok._0;
      } else {
        return _bind$42;
      }
      const _bind$43 = _M0FP27ZSY22215gdsii18encode__xy__points(buf, _bx.points, "BOX");
      if (_bind$43.$tag === 1) {
        const _ok = _bind$43;
        _ok._0;
      } else {
        return _bind$43;
      }
      const _bind$44 = _M0FP27ZSY22215gdsii18encode__properties(buf, _bx.properties);
      if (_bind$44.$tag === 1) {
        const _ok = _bind$44;
        _ok._0;
      } else {
        return _bind$44;
      }
      return _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType5EndEl__, _M0DTP27ZSY22215gdsii13RecordPayload5Empty__);
    }
    default: {
      const _Node = elem;
      const _nd = _Node._0;
      const _bind$45 = _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType4Node__, _M0DTP27ZSY22215gdsii13RecordPayload5Empty__);
      if (_bind$45.$tag === 1) {
        const _ok = _bind$45;
        _ok._0;
      } else {
        return _bind$45;
      }
      const _bind$46 = _M0FP27ZSY22215gdsii22encode__common__prefix(buf, _nd.elflags, _nd.plex);
      if (_bind$46.$tag === 1) {
        const _ok = _bind$46;
        _ok._0;
      } else {
        return _bind$46;
      }
      const _bind$47 = _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType5Layer__, new _M0DTP27ZSY22215gdsii13RecordPayload5Int2s(new _M0TPB5ArrayGiE([_nd.layer], 1)));
      if (_bind$47.$tag === 1) {
        const _ok = _bind$47;
        _ok._0;
      } else {
        return _bind$47;
      }
      const _bind$48 = _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType8NodeType__, new _M0DTP27ZSY22215gdsii13RecordPayload5Int2s(new _M0TPB5ArrayGiE([_nd.nodetype], 1)));
      if (_bind$48.$tag === 1) {
        const _ok = _bind$48;
        _ok._0;
      } else {
        return _bind$48;
      }
      const _bind$49 = _M0FP27ZSY22215gdsii18encode__xy__points(buf, _nd.points, "NODE");
      if (_bind$49.$tag === 1) {
        const _ok = _bind$49;
        _ok._0;
      } else {
        return _bind$49;
      }
      const _bind$50 = _M0FP27ZSY22215gdsii18encode__properties(buf, _nd.properties);
      if (_bind$50.$tag === 1) {
        const _ok = _bind$50;
        _ok._0;
      } else {
        return _bind$50;
      }
      return _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType5EndEl__, _M0DTP27ZSY22215gdsii13RecordPayload5Empty__);
    }
  }
}
function _M0FP27ZSY22215gdsii23encode__two__timestamps(buf, rec_type, t1, t2) {
  return _M0FP27ZSY22215gdsii14encode__record(buf, rec_type, new _M0DTP27ZSY22215gdsii13RecordPayload5Int2s(new _M0TPB5ArrayGiE([t1.year, t1.month, t1.day, t1.hour, t1.minute, t1.second, t2.year, t2.month, t2.day, t2.hour, t2.minute, t2.second], 12)));
}
function _M0FP27ZSY22215gdsii15encode__library(lib) {
  let _tmp;
  const _p = lib.user_unit_per_dbu;
  if (!(_p >= _M0FPB18double__min__value && _p <= _M0FPB18double__max__value)) {
    _tmp = true;
  } else {
    _tmp = lib.user_unit_per_dbu <= 0;
  }
  if (_tmp) {
    return new _M0DTPC16result6ResultGzRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error41ZSY2221_2fgdsii_2eGdsError_2eInvalidFloat("user_unit_per_dbu must be finite and > 0"));
  }
  let _tmp$2;
  const _p$2 = lib.meters_per_dbu;
  if (!(_p$2 >= _M0FPB18double__min__value && _p$2 <= _M0FPB18double__max__value)) {
    _tmp$2 = true;
  } else {
    _tmp$2 = lib.meters_per_dbu <= 0;
  }
  if (_tmp$2) {
    return new _M0DTPC16result6ResultGzRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error41ZSY2221_2fgdsii_2eGdsError_2eInvalidFloat("meters_per_dbu must be finite and > 0"));
  }
  const buf = _M0MPC16buffer6Buffer14Buffer_2einner(1024);
  const _bind = _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType6Header__, new _M0DTP27ZSY22215gdsii13RecordPayload5Int2s(new _M0TPB5ArrayGiE([lib.version], 1)));
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _ok._0;
  } else {
    return _bind;
  }
  const _bind$2 = _M0FP27ZSY22215gdsii23encode__two__timestamps(buf, _M0DTP27ZSY22215gdsii10RecordType6BgnLib__, lib.mod_time, lib.access_time);
  if (_bind$2.$tag === 1) {
    const _ok = _bind$2;
    _ok._0;
  } else {
    return _bind$2;
  }
  const _bind$3 = _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType7LibName__, new _M0DTP27ZSY22215gdsii13RecordPayload5Ascii(lib.name));
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  const _bind$4 = lib.reflibs;
  const _bind$5 = _bind$4.len;
  const _bind$6 = _bind$4.buf;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind$5) {
      const rlib = _bind$6[_];
      const _bind$7 = _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType7RefLibs__, new _M0DTP27ZSY22215gdsii13RecordPayload5Ascii(rlib));
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _ok._0;
      } else {
        return _bind$7;
      }
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$7 = lib.fonts;
  const _bind$8 = _bind$7.len;
  const _bind$9 = _bind$7.buf;
  let _tmp$4 = 0;
  while (true) {
    const _ = _tmp$4;
    if (_ < _bind$8) {
      const font = _bind$9[_];
      const _bind$10 = _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType5Fonts__, new _M0DTP27ZSY22215gdsii13RecordPayload5Ascii(font));
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        _ok._0;
      } else {
        return _bind$10;
      }
      _tmp$4 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$10 = lib.attrtable;
  if (_bind$10 === undefined) {
  } else {
    const _Some = _bind$10;
    const _attr = _Some;
    const _bind$11 = _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType9AttrTable__, new _M0DTP27ZSY22215gdsii13RecordPayload5Ascii(_attr));
    if (_bind$11.$tag === 1) {
      const _ok = _bind$11;
      _ok._0;
    } else {
      return _bind$11;
    }
  }
  const _bind$11 = lib.generations;
  if (_bind$11 === undefined) {
  } else {
    const _Some = _bind$11;
    const _gen = _Some;
    const _bind$12 = _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType11Generations__, new _M0DTP27ZSY22215gdsii13RecordPayload5Int2s(new _M0TPB5ArrayGiE([_gen], 1)));
    if (_bind$12.$tag === 1) {
      const _ok = _bind$12;
      _ok._0;
    } else {
      return _bind$12;
    }
  }
  const _bind$12 = _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType5Units__, new _M0DTP27ZSY22215gdsii13RecordPayload6Real8s(new _M0TPB5ArrayGdE([lib.user_unit_per_dbu, lib.meters_per_dbu], 2)));
  if (_bind$12.$tag === 1) {
    const _ok = _bind$12;
    _ok._0;
  } else {
    return _bind$12;
  }
  const _bind$13 = lib.cells;
  const _bind$14 = _bind$13.len;
  const _bind$15 = _bind$13.buf;
  let _tmp$5 = 0;
  while (true) {
    const _ = _tmp$5;
    if (_ < _bind$14) {
      const cell = _bind$15[_];
      const _bind$16 = _M0FP27ZSY22215gdsii23encode__two__timestamps(buf, _M0DTP27ZSY22215gdsii10RecordType6BgnStr__, cell.creation_time, cell.mod_time);
      if (_bind$16.$tag === 1) {
        const _ok = _bind$16;
        _ok._0;
      } else {
        return _bind$16;
      }
      const _bind$17 = _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType7StrName__, new _M0DTP27ZSY22215gdsii13RecordPayload5Ascii(cell.name));
      if (_bind$17.$tag === 1) {
        const _ok = _bind$17;
        _ok._0;
      } else {
        return _bind$17;
      }
      const _bind$18 = cell.elements;
      const _bind$19 = _bind$18.len;
      const _bind$20 = _bind$18.buf;
      let _tmp$6 = 0;
      while (true) {
        const _$2 = _tmp$6;
        if (_$2 < _bind$19) {
          const elem = _bind$20[_$2];
          const _bind$21 = _M0FP27ZSY22215gdsii15encode__element(buf, elem);
          if (_bind$21.$tag === 1) {
            const _ok = _bind$21;
            _ok._0;
          } else {
            return _bind$21;
          }
          _tmp$6 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$21 = _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType6EndStr__, _M0DTP27ZSY22215gdsii13RecordPayload5Empty__);
      if (_bind$21.$tag === 1) {
        const _ok = _bind$21;
        _ok._0;
      } else {
        return _bind$21;
      }
      _tmp$5 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$16 = _M0FP27ZSY22215gdsii14encode__record(buf, _M0DTP27ZSY22215gdsii10RecordType6EndLib__, _M0DTP27ZSY22215gdsii13RecordPayload5Empty__);
  if (_bind$16.$tag === 1) {
    const _ok = _bind$16;
    _ok._0;
  } else {
    return _bind$16;
  }
  return new _M0DTPC16result6ResultGzRP27ZSY22215gdsii8GdsErrorE2Ok(_M0MPC16buffer6Buffer9to__bytes(buf));
}
function _M0FP27ZSY22215gdsii22sample__audit__defects() {
  const bad_cell = _M0MP27ZSY22215gdsii7GdsCell3new("DEFECTIVE_TOP", new _M0TPB5ArrayGRP27ZSY22215gdsii10GdsElementE([new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary3new(7, 0, new _M0TPB5ArrayGRP27ZSY22215gdsii5PointE([_M0MP27ZSY22215gdsii5Point3new(0, 0), _M0MP27ZSY22215gdsii5Point3new(0, 0), _M0MP27ZSY22215gdsii5Point3new(103, 0), _M0MP27ZSY22215gdsii5Point3new(103, 200), _M0MP27ZSY22215gdsii5Point3new(0, 200)], 5), _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, undefined)), new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary3new(3, 0, new _M0TPB5ArrayGRP27ZSY22215gdsii5PointE([_M0MP27ZSY22215gdsii5Point3new(300, 0), _M0MP27ZSY22215gdsii5Point3new(400, 0), _M0MP27ZSY22215gdsii5Point3new(300, 0)], 3), _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, undefined)), new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary3new(2, 0, new _M0TPB5ArrayGRP27ZSY22215gdsii5PointE([_M0MP27ZSY22215gdsii5Point3new(500, 0), _M0MP27ZSY22215gdsii5Point3new(700, 0), _M0MP27ZSY22215gdsii5Point3new(600, 0), _M0MP27ZSY22215gdsii5Point3new(500, 0)], 4), _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, undefined)), new _M0DTP27ZSY22215gdsii10GdsElement4Path(_M0MP27ZSY22215gdsii4Path3new(9, 0, new _M0TPB5ArrayGRP27ZSY22215gdsii5PointE([_M0MP27ZSY22215gdsii5Point3new(0, 400), _M0MP27ZSY22215gdsii5Point3new(500, 500)], 2), _M0FP27ZSY22215gdsii22sample__audit__defectsN6constrS5185, undefined, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, undefined)), new _M0DTP27ZSY22215gdsii10GdsElement4Sref(_M0MP27ZSY22215gdsii4Sref3new("MISSING_PAD_CELL", _M0MP27ZSY22215gdsii5Point3new(800, 200), _M0DTPC16option6OptionGORP27ZSY22215gdsii6StransE4None__, undefined, undefined, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, undefined)), new _M0DTP27ZSY22215gdsii10GdsElement4Sref(_M0MP27ZSY22215gdsii4Sref3new("CYCLE_A", _M0MP27ZSY22215gdsii5Point3new(0, 600), _M0DTPC16option6OptionGORP27ZSY22215gdsii6StransE4None__, undefined, undefined, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, undefined))], 6), undefined, undefined);
  const cyc_a = _M0MP27ZSY22215gdsii7GdsCell3new("CYCLE_A", new _M0TPB5ArrayGRP27ZSY22215gdsii10GdsElementE([new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary4rect(1, 0, 0, 0, 200, 200)), new _M0DTP27ZSY22215gdsii10GdsElement4Sref(_M0MP27ZSY22215gdsii4Sref3new("CYCLE_B", _M0MP27ZSY22215gdsii5Point3new(300, 0), _M0DTPC16option6OptionGORP27ZSY22215gdsii6StransE4None__, undefined, undefined, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, undefined))], 2), undefined, undefined);
  const cyc_b = _M0MP27ZSY22215gdsii7GdsCell3new("CYCLE_B", new _M0TPB5ArrayGRP27ZSY22215gdsii10GdsElementE([new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary4rect(1, 0, 0, 0, 100, 100)), new _M0DTP27ZSY22215gdsii10GdsElement4Sref(_M0MP27ZSY22215gdsii4Sref3new("CYCLE_A", _M0MP27ZSY22215gdsii5Point3new(0, 300), _M0DTPC16option6OptionGORP27ZSY22215gdsii6StransE4None__, undefined, undefined, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, undefined))], 2), undefined, undefined);
  const lib = _M0MP27ZSY22215gdsii10GdsLibrary3new("DEFECT_TAPE_LIB", undefined, _M0DTPC16option6OptionGdE4None__, _M0DTPC16option6OptionGdE4None__, undefined, undefined, undefined, undefined, _M0DTPC16option6OptionGOsE4None__, _M0DTPC16option6OptionGOiE4None__, new _M0TPB5ArrayGRP27ZSY22215gdsii7GdsCellE([bad_cell, cyc_a, cyc_b], 3));
  return _M0FP27ZSY22215gdsii15encode__library(lib);
}
function _M0FP27ZSY22215gdsii24sample__ring__oscillator() {
  const inv = _M0MP27ZSY22215gdsii7GdsCell3new("INV_STAGE", new _M0TPB5ArrayGRP27ZSY22215gdsii10GdsElementE([new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary4rect(1, 0, -100, 2200, 1700, 4400)), new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary4rect(2, 0, 200, 2600, 1400, 3800)), new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary4rect(2, 0, 200, 600, 1400, 1600)), new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary4rect(4, 0, 100, 450, 1500, 1750)), new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary4rect(5, 0, 100, 2450, 1500, 3950)), new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary4rect(3, 0, 700, 350, 900, 4050)), new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary4rect(3, 0, 560, 1940, 1040, 2260)), new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary4rect(6, 0, 730, 2030, 870, 2170)), new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary4rect(6, 0, 330, 3130, 470, 3270)), new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary4rect(6, 0, 330, 1030, 470, 1170)), new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary4rect(6, 0, 1130, 3130, 1270, 3270)), new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary4rect(6, 0, 1130, 1030, 1270, 1170)), new _M0DTP27ZSY22215gdsii10GdsElement4Path(_M0MP27ZSY22215gdsii4Path3new(7, 0, new _M0TPB5ArrayGRP27ZSY22215gdsii5PointE([_M0MP27ZSY22215gdsii5Point3new(0, 4200), _M0MP27ZSY22215gdsii5Point3new(2000, 4200)], 2), _M0FP27ZSY22215gdsii24sample__ring__oscillatorN6constrS5190, _M0FP27ZSY22215gdsii24sample__ring__oscillatorN6constrS5191, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, undefined)), new _M0DTP27ZSY22215gdsii10GdsElement4Path(_M0MP27ZSY22215gdsii4Path3new(7, 0, new _M0TPB5ArrayGRP27ZSY22215gdsii5PointE([_M0MP27ZSY22215gdsii5Point3new(0, 200), _M0MP27ZSY22215gdsii5Point3new(2000, 200)], 2), _M0FP27ZSY22215gdsii24sample__ring__oscillatorN6constrS5192, _M0FP27ZSY22215gdsii24sample__ring__oscillatorN6constrS5193, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, undefined)), new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary4rect(7, 0, 280, 3080, 520, 4200)), new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary4rect(7, 0, 280, 200, 520, 1220)), new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary4rect(7, 0, 680, 1980, 920, 2220)), new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary4rect(7, 0, 1080, 980, 1320, 3320)), new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary4rect(8, 0, 750, 2050, 850, 2150)), new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary4rect(8, 0, 1150, 2050, 1250, 2150)), new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary4rect(9, 0, 700, 2000, 900, 2200)), new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary4rect(9, 0, 1100, 2000, 1300, 2200)), new _M0DTP27ZSY22215gdsii10GdsElement4Text(_M0MP27ZSY22215gdsii4Text3new(9, 1, _M0MP27ZSY22215gdsii5Point3new(800, 2100), "IN", _M0DTPC16option6OptionGORP27ZSY22215gdsii16TextPresentationE4None__, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGORP27ZSY22215gdsii6StransE4None__, undefined, undefined, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, undefined)), new _M0DTP27ZSY22215gdsii10GdsElement4Text(_M0MP27ZSY22215gdsii4Text3new(9, 1, _M0MP27ZSY22215gdsii5Point3new(1200, 2100), "OUT", _M0DTPC16option6OptionGORP27ZSY22215gdsii16TextPresentationE4None__, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGORP27ZSY22215gdsii6StransE4None__, undefined, undefined, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, undefined))], 24), undefined, undefined);
  const top_elems = new _M0TPB5ArrayGRP27ZSY22215gdsii10GdsElementE([], 0);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < 5) {
      _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(top_elems, new _M0DTP27ZSY22215gdsii10GdsElement4Sref(_M0MP27ZSY22215gdsii4Sref3new("INV_STAGE", _M0MP27ZSY22215gdsii5Point3new(Math.imul(i, 2000) | 0, 0), _M0DTPC16option6OptionGORP27ZSY22215gdsii6StransE4None__, undefined, undefined, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, undefined)));
      if (i < 4) {
        const x_out = (Math.imul(i, 2000) | 0) + 1200 | 0;
        const x_in = (Math.imul(i + 1 | 0, 2000) | 0) + 800 | 0;
        _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(top_elems, new _M0DTP27ZSY22215gdsii10GdsElement4Path(_M0MP27ZSY22215gdsii4Path3new(9, 0, new _M0TPB5ArrayGRP27ZSY22215gdsii5PointE([_M0MP27ZSY22215gdsii5Point3new(x_out, 2100), _M0MP27ZSY22215gdsii5Point3new(x_in, 2100)], 2), _M0FP27ZSY22215gdsii24sample__ring__oscillatorN6constrS5194, _M0FP27ZSY22215gdsii24sample__ring__oscillatorN6constrS5195, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, undefined)));
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(top_elems, new _M0DTP27ZSY22215gdsii10GdsElement4Path(_M0MP27ZSY22215gdsii4Path3new(7, 0, new _M0TPB5ArrayGRP27ZSY22215gdsii5PointE([_M0MP27ZSY22215gdsii5Point3new(-200, 4200), _M0MP27ZSY22215gdsii5Point3new(9800, 4200)], 2), _M0FP27ZSY22215gdsii24sample__ring__oscillatorN6constrS5196, _M0FP27ZSY22215gdsii24sample__ring__oscillatorN6constrS5197, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, undefined)));
  _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(top_elems, new _M0DTP27ZSY22215gdsii10GdsElement4Path(_M0MP27ZSY22215gdsii4Path3new(7, 0, new _M0TPB5ArrayGRP27ZSY22215gdsii5PointE([_M0MP27ZSY22215gdsii5Point3new(-200, 200), _M0MP27ZSY22215gdsii5Point3new(9800, 200)], 2), _M0FP27ZSY22215gdsii24sample__ring__oscillatorN6constrS5198, _M0FP27ZSY22215gdsii24sample__ring__oscillatorN6constrS5199, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, undefined)));
  _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(top_elems, new _M0DTP27ZSY22215gdsii10GdsElement4Path(_M0MP27ZSY22215gdsii4Path3new(9, 0, new _M0TPB5ArrayGRP27ZSY22215gdsii5PointE([_M0MP27ZSY22215gdsii5Point3new(9200, 2100), _M0MP27ZSY22215gdsii5Point3new(9600, 2100), _M0MP27ZSY22215gdsii5Point3new(9600, 4900), _M0MP27ZSY22215gdsii5Point3new(800, 4900), _M0MP27ZSY22215gdsii5Point3new(800, 2100)], 5), _M0FP27ZSY22215gdsii24sample__ring__oscillatorN6constrS5200, _M0FP27ZSY22215gdsii24sample__ring__oscillatorN6constrS5201, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, undefined)));
  _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(top_elems, new _M0DTP27ZSY22215gdsii10GdsElement4Path(_M0MP27ZSY22215gdsii4Path3new(9, 0, new _M0TPB5ArrayGRP27ZSY22215gdsii5PointE([_M0MP27ZSY22215gdsii5Point3new(9600, 4900), _M0MP27ZSY22215gdsii5Point3new(10400, 4900)], 2), _M0FP27ZSY22215gdsii24sample__ring__oscillatorN6constrS5202, _M0FP27ZSY22215gdsii24sample__ring__oscillatorN6constrS5203, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, undefined)));
  _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(top_elems, new _M0DTP27ZSY22215gdsii10GdsElement4Text(_M0MP27ZSY22215gdsii4Text3new(7, 1, _M0MP27ZSY22215gdsii5Point3new(4800, 4200), "VDD", _M0DTPC16option6OptionGORP27ZSY22215gdsii16TextPresentationE4None__, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGORP27ZSY22215gdsii6StransE4None__, undefined, undefined, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, undefined)));
  _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(top_elems, new _M0DTP27ZSY22215gdsii10GdsElement4Text(_M0MP27ZSY22215gdsii4Text3new(7, 1, _M0MP27ZSY22215gdsii5Point3new(4800, 200), "GND", _M0DTPC16option6OptionGORP27ZSY22215gdsii16TextPresentationE4None__, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGORP27ZSY22215gdsii6StransE4None__, undefined, undefined, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, undefined)));
  _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(top_elems, new _M0DTP27ZSY22215gdsii10GdsElement4Text(_M0MP27ZSY22215gdsii4Text3new(9, 1, _M0MP27ZSY22215gdsii5Point3new(10400, 4900), "OSC_OUT", _M0DTPC16option6OptionGORP27ZSY22215gdsii16TextPresentationE4None__, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGORP27ZSY22215gdsii6StransE4None__, undefined, undefined, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, undefined)));
  return _M0MP27ZSY22215gdsii10GdsLibrary3new("RING_OSC_5_LIB", undefined, _M0DTPC16option6OptionGdE4None__, _M0DTPC16option6OptionGdE4None__, undefined, undefined, undefined, undefined, _M0DTPC16option6OptionGOsE4None__, _M0DTPC16option6OptionGOiE4None__, new _M0TPB5ArrayGRP27ZSY22215gdsii7GdsCellE([inv, _M0MP27ZSY22215gdsii7GdsCell3new("RING_OSC_5_TOP", top_elems, undefined, undefined)], 2));
}
function _M0MP27ZSY22215gdsii8DataType10from__code(code) {
  switch (code) {
    case 0: {
      return _M0DTP27ZSY22215gdsii8DataType6NoData__;
    }
    case 1: {
      return _M0DTP27ZSY22215gdsii8DataType8BitArray__;
    }
    case 2: {
      return _M0DTP27ZSY22215gdsii8DataType4Int2__;
    }
    case 3: {
      return _M0DTP27ZSY22215gdsii8DataType4Int4__;
    }
    case 4: {
      return _M0DTP27ZSY22215gdsii8DataType5Real4__;
    }
    case 5: {
      return _M0DTP27ZSY22215gdsii8DataType5Real8__;
    }
    case 6: {
      return _M0DTP27ZSY22215gdsii8DataType11AsciiString__;
    }
    default: {
      return new _M0DTP27ZSY22215gdsii8DataType7Unknown(code);
    }
  }
}
function _M0MP27ZSY22215gdsii10RecordType10from__code(code) {
  switch (code) {
    case 0: {
      return _M0DTP27ZSY22215gdsii10RecordType6Header__;
    }
    case 1: {
      return _M0DTP27ZSY22215gdsii10RecordType6BgnLib__;
    }
    case 2: {
      return _M0DTP27ZSY22215gdsii10RecordType7LibName__;
    }
    case 3: {
      return _M0DTP27ZSY22215gdsii10RecordType5Units__;
    }
    case 4: {
      return _M0DTP27ZSY22215gdsii10RecordType6EndLib__;
    }
    case 5: {
      return _M0DTP27ZSY22215gdsii10RecordType6BgnStr__;
    }
    case 6: {
      return _M0DTP27ZSY22215gdsii10RecordType7StrName__;
    }
    case 7: {
      return _M0DTP27ZSY22215gdsii10RecordType6EndStr__;
    }
    case 8: {
      return _M0DTP27ZSY22215gdsii10RecordType8Boundary__;
    }
    case 9: {
      return _M0DTP27ZSY22215gdsii10RecordType4Path__;
    }
    case 10: {
      return _M0DTP27ZSY22215gdsii10RecordType4Sref__;
    }
    case 11: {
      return _M0DTP27ZSY22215gdsii10RecordType4Aref__;
    }
    case 12: {
      return _M0DTP27ZSY22215gdsii10RecordType4Text__;
    }
    case 13: {
      return _M0DTP27ZSY22215gdsii10RecordType5Layer__;
    }
    case 14: {
      return _M0DTP27ZSY22215gdsii10RecordType8Datatype__;
    }
    case 15: {
      return _M0DTP27ZSY22215gdsii10RecordType5Width__;
    }
    case 16: {
      return _M0DTP27ZSY22215gdsii10RecordType2Xy__;
    }
    case 17: {
      return _M0DTP27ZSY22215gdsii10RecordType5EndEl__;
    }
    case 18: {
      return _M0DTP27ZSY22215gdsii10RecordType5Sname__;
    }
    case 19: {
      return _M0DTP27ZSY22215gdsii10RecordType6ColRow__;
    }
    case 20: {
      return _M0DTP27ZSY22215gdsii10RecordType8TextNode__;
    }
    case 21: {
      return _M0DTP27ZSY22215gdsii10RecordType4Node__;
    }
    case 22: {
      return _M0DTP27ZSY22215gdsii10RecordType8TextType__;
    }
    case 23: {
      return _M0DTP27ZSY22215gdsii10RecordType12Presentation__;
    }
    case 24: {
      return _M0DTP27ZSY22215gdsii10RecordType7Spacing__;
    }
    case 25: {
      return _M0DTP27ZSY22215gdsii10RecordType14AsciiStringRec__;
    }
    case 26: {
      return _M0DTP27ZSY22215gdsii10RecordType6Strans__;
    }
    case 27: {
      return _M0DTP27ZSY22215gdsii10RecordType3Mag__;
    }
    case 28: {
      return _M0DTP27ZSY22215gdsii10RecordType5Angle__;
    }
    case 29: {
      return _M0DTP27ZSY22215gdsii10RecordType8UInteger__;
    }
    case 30: {
      return _M0DTP27ZSY22215gdsii10RecordType7UString__;
    }
    case 31: {
      return _M0DTP27ZSY22215gdsii10RecordType7RefLibs__;
    }
    case 32: {
      return _M0DTP27ZSY22215gdsii10RecordType5Fonts__;
    }
    case 33: {
      return _M0DTP27ZSY22215gdsii10RecordType8PathType__;
    }
    case 34: {
      return _M0DTP27ZSY22215gdsii10RecordType11Generations__;
    }
    case 35: {
      return _M0DTP27ZSY22215gdsii10RecordType9AttrTable__;
    }
    case 36: {
      return _M0DTP27ZSY22215gdsii10RecordType9StypTable__;
    }
    case 37: {
      return _M0DTP27ZSY22215gdsii10RecordType7StrType__;
    }
    case 38: {
      return _M0DTP27ZSY22215gdsii10RecordType7ElFlags__;
    }
    case 39: {
      return _M0DTP27ZSY22215gdsii10RecordType5ElKey__;
    }
    case 40: {
      return _M0DTP27ZSY22215gdsii10RecordType8LinkType__;
    }
    case 41: {
      return _M0DTP27ZSY22215gdsii10RecordType8LinkKeys__;
    }
    case 42: {
      return _M0DTP27ZSY22215gdsii10RecordType8NodeType__;
    }
    case 43: {
      return _M0DTP27ZSY22215gdsii10RecordType8PropAttr__;
    }
    case 44: {
      return _M0DTP27ZSY22215gdsii10RecordType9PropValue__;
    }
    case 45: {
      return _M0DTP27ZSY22215gdsii10RecordType3Box__;
    }
    case 46: {
      return _M0DTP27ZSY22215gdsii10RecordType7BoxType__;
    }
    case 47: {
      return _M0DTP27ZSY22215gdsii10RecordType4Plex__;
    }
    case 48: {
      return _M0DTP27ZSY22215gdsii10RecordType7BgnExtn__;
    }
    case 49: {
      return _M0DTP27ZSY22215gdsii10RecordType7EndExtn__;
    }
    case 50: {
      return _M0DTP27ZSY22215gdsii10RecordType7TapeNum__;
    }
    case 51: {
      return _M0DTP27ZSY22215gdsii10RecordType8TapeCode__;
    }
    case 52: {
      return _M0DTP27ZSY22215gdsii10RecordType8StrClass__;
    }
    case 53: {
      return _M0DTP27ZSY22215gdsii10RecordType8Reserved__;
    }
    case 54: {
      return _M0DTP27ZSY22215gdsii10RecordType6Format__;
    }
    case 55: {
      return _M0DTP27ZSY22215gdsii10RecordType4Mask__;
    }
    case 56: {
      return _M0DTP27ZSY22215gdsii10RecordType8EndMasks__;
    }
    case 57: {
      return _M0DTP27ZSY22215gdsii10RecordType10LibDirSize__;
    }
    case 58: {
      return _M0DTP27ZSY22215gdsii10RecordType7SrfName__;
    }
    case 59: {
      return _M0DTP27ZSY22215gdsii10RecordType8LibSecur__;
    }
    default: {
      return new _M0DTP27ZSY22215gdsii10RecordType7Unknown(code);
    }
  }
}
function _M0FP27ZSY22215gdsii22read__uint16__be__view(v, off) {
  if (off < 0 || off >= (v.end - v.start | 0)) {
    $panic();
  }
  const _tmp = v.buf[v.start + off | 0] << 8;
  const _bind = off + 1 | 0;
  if (_bind < 0 || _bind >= (v.end - v.start | 0)) {
    $panic();
  }
  return _tmp | v.buf[v.start + _bind | 0];
}
function _M0FP27ZSY22215gdsii21read__int16__be__view(v, off) {
  const u = _M0FP27ZSY22215gdsii22read__uint16__be__view(v, off);
  return u >= 32768 ? u - 65536 | 0 : u;
}
function _M0FP27ZSY22215gdsii21read__int32__be__view(v, off) {
  if (off < 0 || off >= (v.end - v.start | 0)) {
    $panic();
  }
  const b0 = v.buf[v.start + off | 0];
  const _bind = off + 1 | 0;
  if (_bind < 0 || _bind >= (v.end - v.start | 0)) {
    $panic();
  }
  const b1 = v.buf[v.start + _bind | 0];
  const _bind$2 = off + 2 | 0;
  if (_bind$2 < 0 || _bind$2 >= (v.end - v.start | 0)) {
    $panic();
  }
  const b2 = v.buf[v.start + _bind$2 | 0];
  const _bind$3 = off + 3 | 0;
  if (_bind$3 < 0 || _bind$3 >= (v.end - v.start | 0)) {
    $panic();
  }
  const b3 = v.buf[v.start + _bind$3 | 0];
  return b0 << 24 | b1 << 16 | b2 << 8 | b3;
}
function _M0FP27ZSY22215gdsii19decode__ascii__view(v) {
  let end = v.end - v.start | 0;
  while (true) {
    let _tmp;
    if (end > 0) {
      const _bind = end - 1 | 0;
      if (_bind < 0 || _bind >= (v.end - v.start | 0)) {
        $panic();
      }
      _tmp = v.buf[v.start + _bind | 0] === 0;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      end = end - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(end);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < end) {
      if (i < 0 || i >= (v.end - v.start | 0)) {
        $panic();
      }
      const b = v.buf[v.start + i | 0];
      if (b === 0) {
        break;
      }
      _M0IPB13StringBuilderPB6Logger11write__char(sb, b);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return sb.val;
}
function _M0FP27ZSY22215gdsii18decode__real8__u64(bits) {
  const sign = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, bits) >> BigInt(63 & 63)) & 1n);
  const exp_ibm = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, bits) >> BigInt(56 & 63)) & 127n))) | 0;
  const mant = BigInt.asUintN(64, bits & 72057594037927935n);
  if (BigInt.asUintN(64, mant) === BigInt.asUintN(64, 0n)) {
    if (BigInt.asUintN(64, sign) === BigInt.asUintN(64, 1n)) {
      return -0;
    } else {
      return 0;
    }
  }
  const msb_pos = 63 - $i64_clz(mant) | 0;
  let exp2 = ((Math.imul(4, exp_ibm - 64 | 0) | 0) - 56 | 0) + msb_pos | 0;
  const shift = msb_pos - 52 | 0;
  let sig = shift >= 0 ? _M0FP27ZSY22215gdsii25round__shift__right__even(mant, shift) : BigInt.asUintN(64, mant << BigInt(-shift & 63));
  if (BigInt.asUintN(64, sig) >= BigInt.asUintN(64, 9007199254740992n)) {
    sig = BigInt.asUintN(64, BigInt.asUintN(64, sig) >> BigInt(1 & 63));
    exp2 = exp2 + 1 | 0;
  }
  const _p = exp2 + 1023 | 0;
  const ieee_exp = BigInt.asUintN(64, BigInt(_p));
  const frac = BigInt.asUintN(64, sig & 4503599627370495n);
  const out = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, sign << BigInt(63 & 63)) | BigInt.asUintN(64, ieee_exp << BigInt(52 & 63))) | frac);
  return $i64_reinterpret_f64(out);
}
function _M0FP27ZSY22215gdsii13decode__real4(bytes) {
  if ((bytes.end - bytes.start | 0) !== 4) {
    return new _M0DTPC16result6ResultGdRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error49ZSY2221_2fgdsii_2eGdsError_2eInvalidPayloadLength(`REAL4 requires 4 bytes, got ${_M0MPC13int3Int18to__string_2einner(bytes.end - bytes.start | 0, 10)}`));
  }
  let u32 = 0n;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < 4) {
      const _tmp$2 = BigInt.asUintN(64, u32 << BigInt(8 & 63));
      if (i < 0 || i >= (bytes.end - bytes.start | 0)) {
        $panic();
      }
      u32 = BigInt.asUintN(64, _tmp$2 | _M0MPC14byte4Byte10to__uint64(bytes.buf[bytes.start + i | 0]));
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const sign = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, u32) >> BigInt(31 & 63)) & 1n);
  const exp_ibm = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, u32) >> BigInt(24 & 63)) & 127n);
  const mant24 = BigInt.asUintN(64, u32 & 16777215n);
  if (BigInt.asUintN(64, mant24) === BigInt.asUintN(64, 0n)) {
    return new _M0DTPC16result6ResultGdRP27ZSY22215gdsii8GdsErrorE2Ok(BigInt.asUintN(64, sign) === BigInt.asUintN(64, 1n) ? -0 : 0);
  }
  const u64 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, sign << BigInt(63 & 63)) | BigInt.asUintN(64, exp_ibm << BigInt(56 & 63))) | BigInt.asUintN(64, mant24 << BigInt(32 & 63)));
  return new _M0DTPC16result6ResultGdRP27ZSY22215gdsii8GdsErrorE2Ok(_M0FP27ZSY22215gdsii18decode__real8__u64(u64));
}
function _M0FP27ZSY22215gdsii13decode__real8(bytes) {
  if ((bytes.end - bytes.start | 0) !== 8) {
    return new _M0DTPC16result6ResultGdRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error49ZSY2221_2fgdsii_2eGdsError_2eInvalidPayloadLength(`REAL8 requires 8 bytes, got ${_M0MPC13int3Int18to__string_2einner(bytes.end - bytes.start | 0, 10)}`));
  }
  let u = 0n;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < 8) {
      const _tmp$2 = BigInt.asUintN(64, u << BigInt(8 & 63));
      if (i < 0 || i >= (bytes.end - bytes.start | 0)) {
        $panic();
      }
      u = BigInt.asUintN(64, _tmp$2 | _M0MPC14byte4Byte10to__uint64(bytes.buf[bytes.start + i | 0]));
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGdRP27ZSY22215gdsii8GdsErrorE2Ok(_M0FP27ZSY22215gdsii18decode__real8__u64(u));
}
function _M0FP27ZSY22215gdsii15decode__payload(data_type, body) {
  const n = body.end - body.start | 0;
  switch (data_type.$tag) {
    case 0: {
      if (n !== 0) {
        return new _M0DTPC16result6ResultGRP27ZSY22215gdsii13RecordPayloadRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error49ZSY2221_2fgdsii_2eGdsError_2eInvalidPayloadLength(`NO_DATA record must have 0 payload bytes, got ${_M0MPC13int3Int18to__string_2einner(n, 10)}`));
      }
      return new _M0DTPC16result6ResultGRP27ZSY22215gdsii13RecordPayloadRP27ZSY22215gdsii8GdsErrorE2Ok(_M0DTP27ZSY22215gdsii13RecordPayload5Empty__);
    }
    case 1: {
      if (n !== 2) {
        return new _M0DTPC16result6ResultGRP27ZSY22215gdsii13RecordPayloadRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error49ZSY2221_2fgdsii_2eGdsError_2eInvalidPayloadLength(`BIT_ARRAY record requires 2 payload bytes, got ${_M0MPC13int3Int18to__string_2einner(n, 10)}`));
      }
      return new _M0DTPC16result6ResultGRP27ZSY22215gdsii13RecordPayloadRP27ZSY22215gdsii8GdsErrorE2Ok(new _M0DTP27ZSY22215gdsii13RecordPayload8BitArray(_M0FP27ZSY22215gdsii22read__uint16__be__view(body, 0)));
    }
    case 2: {
      if ((n % 2 | 0) !== 0) {
        return new _M0DTPC16result6ResultGRP27ZSY22215gdsii13RecordPayloadRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error49ZSY2221_2fgdsii_2eGdsError_2eInvalidPayloadLength(`INT2 payload must be 2-byte aligned, got ${_M0MPC13int3Int18to__string_2einner(n, 10)}`));
      }
      const count = n / 2 | 0;
      const arr = _M0MPC15array5Array13Array_2einnerGiE(count);
      let _tmp = 0;
      while (true) {
        const i = _tmp;
        if (i < count) {
          _M0MPC15array5Array4pushGiE(arr, _M0FP27ZSY22215gdsii21read__int16__be__view(body, Math.imul(i, 2) | 0));
          _tmp = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return new _M0DTPC16result6ResultGRP27ZSY22215gdsii13RecordPayloadRP27ZSY22215gdsii8GdsErrorE2Ok(new _M0DTP27ZSY22215gdsii13RecordPayload5Int2s(arr));
    }
    case 3: {
      if ((n % 4 | 0) !== 0) {
        return new _M0DTPC16result6ResultGRP27ZSY22215gdsii13RecordPayloadRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error49ZSY2221_2fgdsii_2eGdsError_2eInvalidPayloadLength(`INT4 payload must be 4-byte aligned, got ${_M0MPC13int3Int18to__string_2einner(n, 10)}`));
      }
      const count$2 = n / 4 | 0;
      const arr$2 = _M0MPC15array5Array13Array_2einnerGiE(count$2);
      let _tmp$2 = 0;
      while (true) {
        const i = _tmp$2;
        if (i < count$2) {
          _M0MPC15array5Array4pushGiE(arr$2, _M0FP27ZSY22215gdsii21read__int32__be__view(body, Math.imul(i, 4) | 0));
          _tmp$2 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return new _M0DTPC16result6ResultGRP27ZSY22215gdsii13RecordPayloadRP27ZSY22215gdsii8GdsErrorE2Ok(new _M0DTP27ZSY22215gdsii13RecordPayload5Int4s(arr$2));
    }
    case 4: {
      if ((n % 4 | 0) !== 0) {
        return new _M0DTPC16result6ResultGRP27ZSY22215gdsii13RecordPayloadRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error49ZSY2221_2fgdsii_2eGdsError_2eInvalidPayloadLength(`REAL4 payload must be 4-byte aligned, got ${_M0MPC13int3Int18to__string_2einner(n, 10)}`));
      }
      const count$3 = n / 4 | 0;
      const arr$3 = _M0MPC15array5Array13Array_2einnerGdE(count$3);
      let _tmp$3 = 0;
      while (true) {
        const i = _tmp$3;
        if (i < count$3) {
          const _bind = Math.imul(i, 4) | 0;
          const _bind$2 = (Math.imul(i, 4) | 0) + 4 | 0;
          const _bind$3 = body.end - body.start | 0;
          const _bind$4 = _bind < 0 ? 0 : _bind > _bind$3 ? _bind$3 : _bind;
          const _bind$5 = _bind$2 < 0 ? 0 : _bind$2 > _bind$3 ? _bind$3 : _bind$2;
          const _bind$6 = _M0FP27ZSY22215gdsii13decode__real4(new _M0TPC15bytes9BytesView(body.buf, body.start + _bind$4 | 0, body.start + (_bind$5 > _bind$4 ? _bind$5 : _bind$4) | 0));
          let _tmp$4;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$4 = _ok._0;
          } else {
            return _bind$6;
          }
          _M0MPC15array5Array4pushGdE(arr$3, _tmp$4);
          _tmp$3 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return new _M0DTPC16result6ResultGRP27ZSY22215gdsii13RecordPayloadRP27ZSY22215gdsii8GdsErrorE2Ok(new _M0DTP27ZSY22215gdsii13RecordPayload6Real8s(arr$3));
    }
    case 5: {
      if ((n % 8 | 0) !== 0) {
        return new _M0DTPC16result6ResultGRP27ZSY22215gdsii13RecordPayloadRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error49ZSY2221_2fgdsii_2eGdsError_2eInvalidPayloadLength(`REAL8 payload must be 8-byte aligned, got ${_M0MPC13int3Int18to__string_2einner(n, 10)}`));
      }
      const count$4 = n / 8 | 0;
      const arr$4 = _M0MPC15array5Array13Array_2einnerGdE(count$4);
      let _tmp$4 = 0;
      while (true) {
        const i = _tmp$4;
        if (i < count$4) {
          const _bind = Math.imul(i, 8) | 0;
          const _bind$2 = (Math.imul(i, 8) | 0) + 8 | 0;
          const _bind$3 = body.end - body.start | 0;
          const _bind$4 = _bind < 0 ? 0 : _bind > _bind$3 ? _bind$3 : _bind;
          const _bind$5 = _bind$2 < 0 ? 0 : _bind$2 > _bind$3 ? _bind$3 : _bind$2;
          const _bind$6 = _M0FP27ZSY22215gdsii13decode__real8(new _M0TPC15bytes9BytesView(body.buf, body.start + _bind$4 | 0, body.start + (_bind$5 > _bind$4 ? _bind$5 : _bind$4) | 0));
          let _tmp$5;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$5 = _ok._0;
          } else {
            return _bind$6;
          }
          _M0MPC15array5Array4pushGdE(arr$4, _tmp$5);
          _tmp$4 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return new _M0DTPC16result6ResultGRP27ZSY22215gdsii13RecordPayloadRP27ZSY22215gdsii8GdsErrorE2Ok(new _M0DTP27ZSY22215gdsii13RecordPayload6Real8s(arr$4));
    }
    case 6: {
      return new _M0DTPC16result6ResultGRP27ZSY22215gdsii13RecordPayloadRP27ZSY22215gdsii8GdsErrorE2Ok(new _M0DTP27ZSY22215gdsii13RecordPayload5Ascii(_M0FP27ZSY22215gdsii19decode__ascii__view(body)));
    }
    default: {
      const _Unknown = data_type;
      const _code = _Unknown._0;
      return new _M0DTPC16result6ResultGRP27ZSY22215gdsii13RecordPayloadRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error44ZSY2221_2fgdsii_2eGdsError_2eInvalidDataType(_code));
    }
  }
}
function _M0MP27ZSY22215gdsii13StreamScanner3new() {
  return new _M0TP27ZSY22215gdsii13StreamScanner(new _M0TPB5ArrayGyE(new Uint8Array([]), 0), 0, 0, false);
}
function _M0MP27ZSY22215gdsii13StreamScanner4feed(self, chunk) {
  if ((chunk.end - chunk.start | 0) === 0) {
    return undefined;
  }
  if (self.pos > 0) {
    const rem = self.pending.len - self.pos | 0;
    if (rem === 0) {
      self.pending = new _M0TPB5ArrayGyE(new Uint8Array([]), 0);
      self.pos = 0;
    } else {
      if (self.pos >= 4096 || (Math.imul(self.pos, 2) | 0) >= self.pending.len) {
        const compacted = _M0MPC15array5Array13Array_2einnerGyE(rem + (chunk.end - chunk.start | 0) | 0);
        let _tmp = self.pos;
        while (true) {
          const i = _tmp;
          if (i < self.pending.len) {
            const _bind = self.pending;
            if (i < 0 || i >= _bind.len) {
              $panic();
            }
            _M0MPC15array5Array4pushGyE(compacted, _bind.buf[i]);
            _tmp = i + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        self.pending = compacted;
        self.pos = 0;
      }
    }
  }
  const _bind = chunk.end - chunk.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const b = chunk.buf[chunk.start + _ | 0];
      _M0MPC15array5Array4pushGyE(self.pending, b);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0MP27ZSY22215gdsii13StreamScanner12next__record(self) {
  while (true) {
    const avail = self.pending.len - self.pos | 0;
    if (avail < 2) {
      return new _M0DTPC16result6ResultGORP27ZSY22215gdsii6RecordRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
    }
    const _bind = self.pending;
    const _bind$2 = self.pos;
    if (_bind$2 < 0 || _bind$2 >= _bind.len) {
      $panic();
    }
    const _tmp = _bind.buf[_bind$2] << 8;
    const _bind$3 = self.pending;
    const _bind$4 = self.pos + 1 | 0;
    if (_bind$4 < 0 || _bind$4 >= _bind$3.len) {
      $panic();
    }
    const rec_len = _tmp | _bind$3.buf[_bind$4];
    if (rec_len === 0 && self.seen_endlib) {
      self.pos = self.pos + 2 | 0;
      self.total_bytes_consumed = self.total_bytes_consumed + 2 | 0;
      continue;
    }
    if (avail < 4) {
      return new _M0DTPC16result6ResultGORP27ZSY22215gdsii6RecordRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
    }
    if (rec_len < 4 || (rec_len % 2 | 0) !== 0) {
      return new _M0DTPC16result6ResultGORP27ZSY22215gdsii6RecordRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error48ZSY2221_2fgdsii_2eGdsError_2eInvalidRecordLength(rec_len));
    }
    if (avail < rec_len) {
      return new _M0DTPC16result6ResultGORP27ZSY22215gdsii6RecordRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
    }
    const _bind$5 = self.pending;
    const _bind$6 = self.pos + 2 | 0;
    if (_bind$6 < 0 || _bind$6 >= _bind$5.len) {
      $panic();
    }
    const rec_type = _M0MP27ZSY22215gdsii10RecordType10from__code(_bind$5.buf[_bind$6]);
    const _bind$7 = self.pending;
    const _bind$8 = self.pos + 3 | 0;
    if (_bind$8 < 0 || _bind$8 >= _bind$7.len) {
      $panic();
    }
    const data_type = _M0MP27ZSY22215gdsii8DataType10from__code(_bind$7.buf[_bind$8]);
    const body_arr = _M0MPC15array5Array13Array_2einnerGyE(rec_len - 4 | 0);
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp$2;
      if (i < (rec_len - 4 | 0)) {
        const _bind$9 = self.pending;
        const _bind$10 = (self.pos + 4 | 0) + i | 0;
        if (_bind$10 < 0 || _bind$10 >= _bind$9.len) {
          $panic();
        }
        _M0MPC15array5Array4pushGyE(body_arr, _bind$9.buf[_bind$10]);
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const body = _M0MPC15bytes5Bytes11from__array(new _M0TPB9ArrayViewGyE(body_arr.buf, 0, body_arr.len));
    const _bind$9 = _M0FP27ZSY22215gdsii15decode__payload(data_type, new _M0TPC15bytes9BytesView(body, 0, body.length));
    let payload;
    if (_bind$9.$tag === 1) {
      const _ok = _bind$9;
      payload = _ok._0;
    } else {
      return _bind$9;
    }
    const offset = self.total_bytes_consumed;
    self.pos = self.pos + rec_len | 0;
    self.total_bytes_consumed = self.total_bytes_consumed + rec_len | 0;
    if (_M0IP27ZSY22215gdsii10RecordTypePB2Eq5equal(rec_type, _M0DTP27ZSY22215gdsii10RecordType6EndLib__)) {
      self.seen_endlib = true;
    }
    return new _M0DTPC16result6ResultGORP27ZSY22215gdsii6RecordRP27ZSY22215gdsii8GdsErrorE2Ok(new _M0TP27ZSY22215gdsii6Record(rec_type, data_type, payload, offset, rec_len));
  }
}
function _M0MP27ZSY22215gdsii13StreamScanner6finish(self) {
  const avail = self.pending.len - self.pos | 0;
  if (avail === 0) {
    return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
  }
  if (self.seen_endlib) {
    let _tmp = self.pos;
    while (true) {
      const i = _tmp;
      if (i < self.pending.len) {
        const _bind = self.pending;
        if (i < 0 || i >= _bind.len) {
          $panic();
        }
        if (_bind.buf[i] !== 0) {
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error45ZSY2221_2fgdsii_2eGdsError_2eTruncatedPayload(avail, avail));
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
  }
  if (avail < 4) {
    return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error44ZSY2221_2fgdsii_2eGdsError_2eTruncatedHeader(avail));
  }
  const _bind = self.pending;
  const _bind$2 = self.pos;
  if (_bind$2 < 0 || _bind$2 >= _bind.len) {
    $panic();
  }
  const _tmp = _bind.buf[_bind$2] << 8;
  const _bind$3 = self.pending;
  const _bind$4 = self.pos + 1 | 0;
  if (_bind$4 < 0 || _bind$4 >= _bind$3.len) {
    $panic();
  }
  const rec_len = _tmp | _bind$3.buf[_bind$4];
  if (rec_len < 4 || (rec_len % 2 | 0) !== 0) {
    return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error48ZSY2221_2fgdsii_2eGdsError_2eInvalidRecordLength(rec_len));
  }
  return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error45ZSY2221_2fgdsii_2eGdsError_2eTruncatedPayload(rec_len, avail));
}
function _M0FP27ZSY22215gdsii14bytes__to__hex(data, max_bytes) {
  const limit = (data.end - data.start | 0) < max_bytes ? data.end - data.start | 0 : max_bytes;
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(Math.imul(limit, 3) | 0);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < limit) {
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 32);
      }
      if (i < 0 || i >= (data.end - data.start | 0)) {
        $panic();
      }
      const b = data.buf[data.start + i | 0];
      const _tmp$2 = b >> 4 & 15;
      const _p = _tmp$2 >>> 0 < _M0FP27ZSY22215gdsii14bytes__to__hexN10hex__charsS5332.length ? _M0FP27ZSY22215gdsii14bytes__to__hexN10hex__charsS5332.charCodeAt(_tmp$2) : $oob();
      _M0IPB13StringBuilderPB6Logger11write__char(sb, _p);
      const _tmp$3 = b & 15;
      const _p$2 = _tmp$3 >>> 0 < _M0FP27ZSY22215gdsii14bytes__to__hexN10hex__charsS5332.length ? _M0FP27ZSY22215gdsii14bytes__to__hexN10hex__charsS5332.charCodeAt(_tmp$3) : $oob();
      _M0IPB13StringBuilderPB6Logger11write__char(sb, _p$2);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if ((data.end - data.start | 0) > max_bytes) {
    const _p = " ...";
    sb.val = `${sb.val}${_p}`;
  }
  return sb.val;
}
function _M0FP27ZSY22215gdsii18summarize__payload(rec) {
  const _bind = rec.payload;
  switch (_bind.$tag) {
    case 0: {
      return "-";
    }
    case 1: {
      const _BitArray = _bind;
      const _b = _BitArray._0;
      let s = "0x";
      let _bind_buf = [12, 8, 4, 0];
      let _bind_len = 4;
      const _bind$2 = _bind_len;
      const _bind$3 = _bind_buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$2) {
          const shift = _bind$3[_];
          const _tmp$2 = s;
          const _tmp$3 = _b >> shift & 15;
          const _p = _tmp$3 >>> 0 < _M0FP27ZSY22215gdsii18summarize__payloadN10hex__charsS5340.length ? _M0FP27ZSY22215gdsii18summarize__payloadN10hex__charsS5340.charCodeAt(_tmp$3) : $oob();
          s = `${_tmp$2}${_M0IPC14char4CharPB4Show10to__string(_p)}`;
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return s;
    }
    case 2: {
      const _Int2s = _bind;
      const _xs = _Int2s._0;
      return _xs.len <= 4 ? _M0FPC15debug10to__stringGRPB5ArrayGiEE(_xs) : `[${_M0MPC13int3Int18to__string_2einner(_xs.len, 10)} INT2s]`;
    }
    case 3: {
      const _Int4s = _bind;
      const _xs$2 = _Int4s._0;
      if (_M0IP27ZSY22215gdsii10RecordTypePB2Eq5equal(rec.record_type, _M0DTP27ZSY22215gdsii10RecordType2Xy__)) {
        const pts = _xs$2.len / 2 | 0;
        if (pts > 0) {
          const _tmp$2 = _M0MPC13int3Int18to__string_2einner(pts, 10);
          if (0 >= _xs$2.len) {
            $panic();
          }
          const _tmp$3 = _M0MPC13int3Int18to__string_2einner(_xs$2.buf[0], 10);
          if (1 >= _xs$2.len) {
            $panic();
          }
          return `${_tmp$2} pts [(${_tmp$3},${_M0MPC13int3Int18to__string_2einner(_xs$2.buf[1], 10)})..]`;
        } else {
          return "0 pts";
        }
      } else {
        return _xs$2.len <= 4 ? _M0FPC15debug10to__stringGRPB5ArrayGiEE(_xs$2) : `[${_M0MPC13int3Int18to__string_2einner(_xs$2.len, 10)} INT4s]`;
      }
    }
    case 4: {
      const _Real8s = _bind;
      const _xs$3 = _Real8s._0;
      if (_xs$3.len === 2) {
        if (0 >= _xs$3.len) {
          $panic();
        }
        const _tmp$2 = String(_xs$3.buf[0]);
        if (1 >= _xs$3.len) {
          $panic();
        }
        return `user=${_tmp$2}, m=${String(_xs$3.buf[1])}`;
      } else {
        if (_xs$3.len === 1) {
          if (0 >= _xs$3.len) {
            $panic();
          }
          return String(_xs$3.buf[0]);
        } else {
          return `[${_M0MPC13int3Int18to__string_2einner(_xs$3.len, 10)} REAL8s]`;
        }
      }
    }
    default: {
      const _Ascii = _bind;
      const _s = _Ascii._0;
      return `\"${_s}\"`;
    }
  }
}
function _M0FP27ZSY22215gdsii24inspect__records_2einner(data, offset, limit) {
  const out = new _M0TPB5ArrayGRP27ZSY22215gdsii13RecordSummaryE([], 0);
  const n = data.length;
  let pos = 0;
  let idx = 0;
  let seen_endlib = false;
  const start_idx = offset > 0 ? offset : 0;
  const max_items = limit > 0 ? limit : 0;
  while (true) {
    if (pos < n) {
      const rem = n - pos | 0;
      if (rem < 2) {
        break;
      }
      const _tmp = pos;
      const _tmp$2 = (_tmp >>> 0 < data.length ? data[_tmp] : $oob()) << 8;
      const _tmp$3 = pos + 1 | 0;
      const rec_len = _tmp$2 | (_tmp$3 >>> 0 < data.length ? data[_tmp$3] : $oob());
      if (rec_len === 0 && seen_endlib) {
        pos = pos + 2 | 0;
        continue;
      }
      if (rem < 4 || (rec_len < 4 || ((rec_len % 2 | 0) !== 0 || rem < rec_len))) {
        break;
      }
      const _tmp$4 = pos + 2 | 0;
      const rt = _M0MP27ZSY22215gdsii10RecordType10from__code(_tmp$4 >>> 0 < data.length ? data[_tmp$4] : $oob());
      const _tmp$5 = pos + 3 | 0;
      const dt = _M0MP27ZSY22215gdsii8DataType10from__code(_tmp$5 >>> 0 < data.length ? data[_tmp$5] : $oob());
      const _bind = pos + 4 | 0;
      const _bind$2 = pos + rec_len | 0;
      const _bind$3 = data.length;
      const _bind$4 = _bind < 0 ? 0 : _bind > _bind$3 ? _bind$3 : _bind;
      const _bind$5 = _bind$2 < 0 ? 0 : _bind$2 > _bind$3 ? _bind$3 : _bind$2;
      const body = new _M0TPC15bytes9BytesView(data, _bind$4, _bind$5 > _bind$4 ? _bind$5 : _bind$4);
      let payload_res;
      let _try_err;
      _L: {
        _L$2: {
          const _bind$6 = _M0FP27ZSY22215gdsii15decode__payload(dt, body);
          let _tmp$6;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$6 = _ok._0;
          } else {
            const _err = _bind$6;
            _try_err = _err._0;
            break _L$2;
          }
          payload_res = new _M0DTPB6ResultGRP27ZSY22215gdsii13RecordPayloadRP27ZSY22215gdsii8GdsErrorE2Ok(_tmp$6);
          break _L;
        }
        payload_res = new _M0DTPB6ResultGRP27ZSY22215gdsii13RecordPayloadRP27ZSY22215gdsii8GdsErrorE3Err(_try_err);
      }
      if (idx >= start_idx && out.len < max_items) {
        let summary;
        if (payload_res.$tag === 1) {
          const _Ok = payload_res;
          const _pl = _Ok._0;
          summary = _M0FP27ZSY22215gdsii18summarize__payload(new _M0TP27ZSY22215gdsii6Record(rt, dt, _pl, pos, rec_len));
        } else {
          const _Err = payload_res;
          const _e = _Err._0;
          summary = `ERR: ${_M0MP27ZSY22215gdsii8GdsError10to__string(_e)}`;
        }
        const _tmp$6 = idx;
        const _tmp$7 = pos;
        const _tmp$8 = _M0FPC15debug10to__stringGRP27ZSY22215gdsii10RecordTypeE(rt);
        const _tmp$9 = _M0FPC15debug10to__stringGRP27ZSY22215gdsii8DataTypeE(dt);
        const _bind$6 = pos;
        const _bind$7 = pos + rec_len | 0;
        const _bind$8 = data.length;
        const _bind$9 = _bind$6 < 0 ? 0 : _bind$6 > _bind$8 ? _bind$8 : _bind$6;
        const _bind$10 = _bind$7 < 0 ? 0 : _bind$7 > _bind$8 ? _bind$8 : _bind$7;
        _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(out, new _M0TP27ZSY22215gdsii13RecordSummary(_tmp$6, _tmp$7, rec_len, _tmp$8, _tmp$9, summary, _M0FP27ZSY22215gdsii14bytes__to__hex(new _M0TPC15bytes9BytesView(data, _bind$9, _bind$10 > _bind$9 ? _bind$10 : _bind$9), 32)));
      }
      if (_M0IP27ZSY22215gdsii10RecordTypePB2Eq5equal(rt, _M0DTP27ZSY22215gdsii10RecordType6EndLib__)) {
        seen_endlib = true;
      }
      pos = pos + rec_len | 0;
      idx = idx + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return { _0: idx, _1: out };
}
function _M0FP27ZSY22215gdsii17uint64__to__hex16(v, nibbles) {
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(nibbles);
  let _tmp = nibbles - 1 | 0;
  while (true) {
    const i = _tmp;
    if (i >= 0) {
      const shift = Math.imul(i, 4) | 0;
      const idx = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, v) >> BigInt(shift & 63)) & 15n))) | 0;
      const _p = idx >>> 0 < _M0FP27ZSY22215gdsii17uint64__to__hex16N6digitsS5396.length ? _M0FP27ZSY22215gdsii17uint64__to__hex16N6digitsS5396.charCodeAt(idx) : $oob();
      _M0IPB13StringBuilderPB6Logger11write__char(sb, _p);
      _tmp = i - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return sb.val;
}
function _M0FP27ZSY22215gdsii19inspect__real8__u64(bits) {
  const sign = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, bits) >> BigInt(63 & 63)) & 1n))) | 0;
  const exp_ibm = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, bits) >> BigInt(56 & 63)) & 127n))) | 0;
  const mant = BigInt.asUintN(64, bits & 72057594037927935n);
  return new _M0TP27ZSY22215gdsii12Real8Inspect(_M0FP27ZSY22215gdsii17uint64__to__hex16(bits, 16), sign, exp_ibm, exp_ibm - 64 | 0, _M0FP27ZSY22215gdsii17uint64__to__hex16(mant, 14), _M0FP27ZSY22215gdsii18decode__real8__u64(bits));
}
function _M0FP27ZSY22215gdsii21inspect__real8__bytes(bytes) {
  if ((bytes.end - bytes.start | 0) !== 8) {
    return new _M0DTPC16result6ResultGRP27ZSY22215gdsii12Real8InspectRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error49ZSY2221_2fgdsii_2eGdsError_2eInvalidPayloadLength(`REAL8 requires 8 bytes, got ${_M0MPC13int3Int18to__string_2einner(bytes.end - bytes.start | 0, 10)}`));
  }
  let u = 0n;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < 8) {
      const _tmp$2 = BigInt.asUintN(64, u << BigInt(8 & 63));
      if (i < 0 || i >= (bytes.end - bytes.start | 0)) {
        $panic();
      }
      u = BigInt.asUintN(64, _tmp$2 | _M0MPC14byte4Byte10to__uint64(bytes.buf[bytes.start + i | 0]));
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRP27ZSY22215gdsii12Real8InspectRP27ZSY22215gdsii8GdsErrorE2Ok(_M0FP27ZSY22215gdsii19inspect__real8__u64(u));
}
function _M0MP27ZSY22215gdsii11Transform2D9from__gds(strans, mag, angle_deg, origin) {
  let reflect;
  if (strans === undefined) {
    reflect = false;
  } else {
    const _Some = strans;
    const _s = _Some;
    reflect = _s.reflection_x;
  }
  const m = _M0MPC16option6Option10unwrap__orGdE(mag, 1);
  const deg = _M0MPC16option6Option10unwrap__orGdE(angle_deg, 0);
  const rad = deg * 3.1415926535897931 / 180;
  const cos_a = _M0FPC14math3cos(rad);
  const sin_a = _M0FPC14math3sin(rad);
  const sy = reflect ? -m : m;
  return new _M0TP27ZSY22215gdsii11Transform2D(m * cos_a, -sy * sin_a, origin.x, m * sin_a, sy * cos_a, origin.y);
}
function _M0MP27ZSY22215gdsii11Transform2D7compose(self, child) {
  return new _M0TP27ZSY22215gdsii11Transform2D(self.a * child.a + self.b * child.c, self.a * child.b + self.b * child.d, self.a * child.tx + self.b * child.ty + self.tx, self.c * child.a + self.d * child.c, self.c * child.b + self.d * child.d, self.c * child.tx + self.d * child.ty + self.ty);
}
function _M0MP27ZSY22215gdsii11Transform2D5apply(self, p) {
  return new _M0TP27ZSY22215gdsii6PointF(self.a * p.x + self.b * p.y + self.tx, self.c * p.x + self.d * p.y + self.ty);
}
function _M0FP27ZSY22215gdsii16build__cell__dagN3dfsS5430(_env, u) {
  const cycles = _env._3;
  const adj = _env._2;
  const stack = _env._1;
  const color = _env._0;
  _M0MPB3Map3setGsiE(color, u, 1);
  _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(stack, u);
  const neighbors = _M0MPC16option6Option10unwrap__orGRPB5ArrayGRP27ZSY22215gdsii11FlatPolygonEE(_M0MPB3Map3getGsRPB5ArrayGsEE(adj, u), new _M0TPB5ArrayGsE([], 0));
  const _bind = neighbors.len;
  const _bind$2 = neighbors.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const v = _bind$2[_];
      const c = _M0MPC16option6Option10unwrap__orGiE(_M0MPB3Map3getGsiE(color, v), 0);
      if (c === 1) {
        const cyc = new _M0TPB5ArrayGsE([], 0);
        let start = false;
        const _bind$3 = stack.len;
        const _bind$4 = stack.buf;
        let _tmp$2 = 0;
        while (true) {
          const _$2 = _tmp$2;
          if (_$2 < _bind$3) {
            const s = _bind$4[_$2];
            if (s === v) {
              start = true;
            }
            if (start) {
              _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(cyc, s);
            }
            _tmp$2 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(cyc, v);
        _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(cycles, cyc);
      } else {
        if (c === 0) {
          _M0FP27ZSY22215gdsii16build__cell__dagN3dfsS5430(_env, v);
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array3popGsE(stack);
  _M0MPB3Map3setGsiE(color, u, 2);
}
function _M0FP27ZSY22215gdsii16build__cell__dag(lib) {
  const cell_names = _M0MPC15array5Array13Array_2einnerGRP27ZSY22215gdsii16LayerDensityStatE(lib.cells.len);
  const _bind = [];
  const defined = _M0MPB3Map3MapGsiE(new _M0TPB9ArrayViewGUsiEE(_bind, 0, 0), undefined);
  const _bind$2 = lib.cells;
  const _bind$3 = _bind$2.len;
  const _bind$4 = _bind$2.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind$3) {
      const c = _bind$4[i];
      _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(cell_names, c.name);
      if (!_M0MPB3Map8containsGsiE(defined, c.name)) {
        _M0MPB3Map3setGsiE(defined, c.name, i);
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$5 = [];
  const adj = _M0MPB3Map3MapGsRPB5ArrayGsEE(new _M0TPB9ArrayViewGUsRPB5ArrayGsEEE(_bind$5, 0, 0), undefined);
  const _bind$6 = [];
  const referenced = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind$6, 0, 0), undefined);
  const edges = new _M0TPB5ArrayGUssEE([], 0);
  const dangling_refs = new _M0TPB5ArrayGUssEE([], 0);
  const _bind$7 = [];
  const edge_seen = _M0MPB3Map3MapGUssEbE(new _M0TPB9ArrayViewGUUssEbEE(_bind$7, 0, 0), undefined);
  const _bind$8 = [];
  const dangle_seen = _M0MPB3Map3MapGUssEbE(new _M0TPB9ArrayViewGUUssEbEE(_bind$8, 0, 0), undefined);
  const _bind$9 = lib.cells;
  const _bind$10 = _bind$9.len;
  const _bind$11 = _bind$9.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$10) {
      const cell = _bind$11[_];
      const _bind$12 = _M0MPB3Map3getGsRPB5ArrayGsEE(adj, cell.name);
      let list;
      if (_bind$12 === undefined) {
        const a = new _M0TPB5ArrayGsE([], 0);
        _M0MPB3Map3setGsRPB5ArrayGsEE(adj, cell.name, a);
        list = a;
      } else {
        const _Some = _bind$12;
        list = _Some;
      }
      const _bind$13 = cell.elements;
      const _bind$14 = _bind$13.len;
      const _bind$15 = _bind$13.buf;
      let _tmp$3 = 0;
      while (true) {
        const _$2 = _tmp$3;
        if (_$2 < _bind$14) {
          const elem = _bind$15[_$2];
          let target;
          switch (elem.$tag) {
            case 2: {
              const _Sref = elem;
              const _s = _Sref._0;
              target = _s.sname;
              break;
            }
            case 3: {
              const _Aref = elem;
              const _a = _Aref._0;
              target = _a.sname;
              break;
            }
            default: {
              target = undefined;
            }
          }
          if (target === undefined) {
          } else {
            const _Some = target;
            const _callee = _Some;
            _M0MPB3Map3setGsbE(referenced, _callee, true);
            const pair = { _0: cell.name, _1: _callee };
            if (_M0MPB3Map8containsGsiE(defined, _callee)) {
              if (!_M0MPB3Map8containsGUssEbE(edge_seen, pair)) {
                _M0MPB3Map3setGUssEbE(edge_seen, pair, true);
                _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(edges, pair);
                _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(list, _callee);
              }
            } else {
              if (!_M0MPB3Map8containsGUssEbE(dangle_seen, pair)) {
                _M0MPB3Map3setGUssEbE(dangle_seen, pair, true);
                _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(dangling_refs, pair);
              }
            }
          }
          _tmp$3 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const top_cells = new _M0TPB5ArrayGsE([], 0);
  const _bind$12 = [];
  const top_seen = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind$12, 0, 0), undefined);
  const _bind$13 = cell_names.len;
  const _bind$14 = cell_names.buf;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind$13) {
      const cname = _bind$14[_];
      if (!_M0MPB3Map8containsGsbE(referenced, cname) && !_M0MPB3Map8containsGsbE(top_seen, cname)) {
        _M0MPB3Map3setGsbE(top_seen, cname, true);
        _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(top_cells, cname);
      }
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$15 = [];
  const color = _M0MPB3Map3MapGsiE(new _M0TPB9ArrayViewGUsiEE(_bind$15, 0, 0), undefined);
  const stack = new _M0TPB5ArrayGsE([], 0);
  const cycles = new _M0TPB5ArrayGRPB5ArrayGsEE([], 0);
  const _env = { _0: color, _1: stack, _2: adj, _3: cycles };
  const _bind$16 = cell_names.len;
  const _bind$17 = cell_names.buf;
  let _tmp$4 = 0;
  while (true) {
    const _ = _tmp$4;
    if (_ < _bind$16) {
      const cname = _bind$17[_];
      if (_M0MPC16option6Option10unwrap__orGiE(_M0MPB3Map3getGsiE(color, cname), 0) === 0) {
        _M0FP27ZSY22215gdsii16build__cell__dagN3dfsS5430(_env, cname);
      }
      _tmp$4 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP27ZSY22215gdsii7CellDag(cell_names, top_cells, edges, dangling_refs, cycles);
}
function _M0FP27ZSY22215gdsii25path__to__polygon_2einner(path, round_segments) {
  const _p = path.width;
  const half_w = ((_p < 0 ? -_p | 0 : _p) + 0) * 0.5;
  if (half_w <= 0 || path.points.len < 2) {
    return new _M0TPB5ArrayGRP27ZSY22215gdsii6PointFE([], 0);
  }
  const pts = new _M0TPB5ArrayGRP27ZSY22215gdsii6PointFE([], 0);
  const _bind = path.points;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const p = _bind$3[_];
      const pf = _M0MP27ZSY22215gdsii6PointF3new(p.x + 0, p.y + 0);
      if (pts.len === 0) {
        _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(pts, pf);
      } else {
        const _bind$4 = pts.len - 1 | 0;
        if (_bind$4 < 0 || _bind$4 >= pts.len) {
          $panic();
        }
        const last = pts.buf[_bind$4];
        if (Math.abs(pf.x - last.x) > 1e-012 || Math.abs(pf.y - last.y) > 1e-012) {
          _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(pts, pf);
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (pts.len < 2) {
    return new _M0TPB5ArrayGRP27ZSY22215gdsii6PointFE([], 0);
  }
  const n = pts.len;
  const seg_dirs = _M0MPC15array5Array13Array_2einnerGRP27ZSY22215gdsii16LayerDensityStatE(n - 1 | 0);
  const seg_norms = _M0MPC15array5Array13Array_2einnerGRP27ZSY22215gdsii16LayerDensityStatE(n - 1 | 0);
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < (n - 1 | 0)) {
      const _bind$4 = i + 1 | 0;
      if (_bind$4 < 0 || _bind$4 >= pts.len) {
        $panic();
      }
      const _tmp$3 = pts.buf[_bind$4].x;
      if (i < 0 || i >= pts.len) {
        $panic();
      }
      const dx = _tmp$3 - pts.buf[i].x;
      const _bind$5 = i + 1 | 0;
      if (_bind$5 < 0 || _bind$5 >= pts.len) {
        $panic();
      }
      const _tmp$4 = pts.buf[_bind$5].y;
      if (i < 0 || i >= pts.len) {
        $panic();
      }
      const dy = _tmp$4 - pts.buf[i].y;
      const len = Math.sqrt(dx * dx + dy * dy);
      const ux = dx / len;
      const uy = dy / len;
      _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(seg_dirs, new _M0TP27ZSY22215gdsii6PointF(ux, uy));
      _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(seg_norms, new _M0TP27ZSY22215gdsii6PointF(-uy, ux));
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let bgn_ext;
  let end_ext;
  let round_caps;
  _L: {
    const _bind$4 = path.path_type;
    switch (_bind$4) {
      case 1: {
        bgn_ext = 0;
        end_ext = 0;
        round_caps = true;
        break _L;
      }
      case 2: {
        bgn_ext = half_w;
        end_ext = half_w;
        round_caps = false;
        break _L;
      }
      case 4: {
        bgn_ext = _M0MPC16option6Option10unwrap__orGiE(path.bgn_extn, 0) + 0;
        end_ext = _M0MPC16option6Option10unwrap__orGiE(path.end_extn, 0) + 0;
        round_caps = false;
        break _L;
      }
      default: {
        bgn_ext = 0;
        end_ext = 0;
        round_caps = false;
        break _L;
      }
    }
  }
  const left_pts = new _M0TPB5ArrayGRP27ZSY22215gdsii6PointFE([], 0);
  const right_pts = new _M0TPB5ArrayGRP27ZSY22215gdsii6PointFE([], 0);
  if (0 >= seg_dirs.len) {
    $panic();
  }
  const u0 = seg_dirs.buf[0];
  if (0 >= seg_norms.len) {
    $panic();
  }
  const n0 = seg_norms.buf[0];
  if (0 >= pts.len) {
    $panic();
  }
  const p0_x = pts.buf[0].x - bgn_ext * u0.x;
  if (0 >= pts.len) {
    $panic();
  }
  const p0_y = pts.buf[0].y - bgn_ext * u0.y;
  _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(left_pts, new _M0TP27ZSY22215gdsii6PointF(p0_x + half_w * n0.x, p0_y + half_w * n0.y));
  _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(right_pts, new _M0TP27ZSY22215gdsii6PointF(p0_x - half_w * n0.x, p0_y - half_w * n0.y));
  let _tmp$3 = 1;
  while (true) {
    const i = _tmp$3;
    if (i < (n - 1 | 0)) {
      const _bind$4 = i - 1 | 0;
      if (_bind$4 < 0 || _bind$4 >= seg_dirs.len) {
        $panic();
      }
      const ua = seg_dirs.buf[_bind$4];
      const _bind$5 = i - 1 | 0;
      if (_bind$5 < 0 || _bind$5 >= seg_norms.len) {
        $panic();
      }
      const na = seg_norms.buf[_bind$5];
      if (i < 0 || i >= seg_dirs.len) {
        $panic();
      }
      const ub = seg_dirs.buf[i];
      if (i < 0 || i >= seg_norms.len) {
        $panic();
      }
      const nb = seg_norms.buf[i];
      if (i < 0 || i >= pts.len) {
        $panic();
      }
      const p = pts.buf[i];
      const dot = ua.x * ub.x + ua.y * ub.y;
      const denom = 1 + dot;
      if (denom >= 0.5) {
        const mx = (na.x + nb.x) / denom * half_w;
        const my = (na.y + nb.y) / denom * half_w;
        _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(left_pts, new _M0TP27ZSY22215gdsii6PointF(p.x + mx, p.y + my));
        _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(right_pts, new _M0TP27ZSY22215gdsii6PointF(p.x - mx, p.y - my));
      } else {
        _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(left_pts, new _M0TP27ZSY22215gdsii6PointF(p.x + half_w * na.x, p.y + half_w * na.y));
        _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(left_pts, new _M0TP27ZSY22215gdsii6PointF(p.x + half_w * nb.x, p.y + half_w * nb.y));
        _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(right_pts, new _M0TP27ZSY22215gdsii6PointF(p.x - half_w * na.x, p.y - half_w * na.y));
        _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(right_pts, new _M0TP27ZSY22215gdsii6PointF(p.x - half_w * nb.x, p.y - half_w * nb.y));
      }
      _tmp$3 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$4 = n - 2 | 0;
  if (_bind$4 < 0 || _bind$4 >= seg_dirs.len) {
    $panic();
  }
  const ul = seg_dirs.buf[_bind$4];
  const _bind$5 = n - 2 | 0;
  if (_bind$5 < 0 || _bind$5 >= seg_norms.len) {
    $panic();
  }
  const nl = seg_norms.buf[_bind$5];
  const _bind$6 = n - 1 | 0;
  if (_bind$6 < 0 || _bind$6 >= pts.len) {
    $panic();
  }
  const pn_x = pts.buf[_bind$6].x + end_ext * ul.x;
  const _bind$7 = n - 1 | 0;
  if (_bind$7 < 0 || _bind$7 >= pts.len) {
    $panic();
  }
  const pn_y = pts.buf[_bind$7].y + end_ext * ul.y;
  _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(left_pts, new _M0TP27ZSY22215gdsii6PointF(pn_x + half_w * nl.x, pn_y + half_w * nl.y));
  _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(right_pts, new _M0TP27ZSY22215gdsii6PointF(pn_x - half_w * nl.x, pn_y - half_w * nl.y));
  const poly = new _M0TPB5ArrayGRP27ZSY22215gdsii6PointFE([], 0);
  const _bind$8 = left_pts.len;
  const _bind$9 = left_pts.buf;
  let _tmp$4 = 0;
  while (true) {
    const _ = _tmp$4;
    if (_ < _bind$8) {
      const lp = _bind$9[_];
      _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(poly, lp);
      _tmp$4 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (round_caps && round_segments >= 2) {
    const _bind$10 = n - 1 | 0;
    if (_bind$10 < 0 || _bind$10 >= pts.len) {
      $panic();
    }
    const end_center = pts.buf[_bind$10];
    const start_ang = _M0FPC14math5atan2(nl.y, nl.x);
    let _tmp$5 = 1;
    while (true) {
      const k = _tmp$5;
      if (k < round_segments) {
        const theta = start_ang - 3.1415926535897931 * (k + 0) / (round_segments + 0);
        _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(poly, new _M0TP27ZSY22215gdsii6PointF(end_center.x + half_w * _M0FPC14math3cos(theta), end_center.y + half_w * _M0FPC14math3sin(theta)));
        _tmp$5 = k + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  let _tmp$5 = right_pts.len - 1 | 0;
  while (true) {
    const i = _tmp$5;
    if (i >= 0) {
      if (i < 0 || i >= right_pts.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(poly, right_pts.buf[i]);
      _tmp$5 = i - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (round_caps && round_segments >= 2) {
    if (0 >= pts.len) {
      $panic();
    }
    const start_center = pts.buf[0];
    const start_ang = _M0FPC14math5atan2(-n0.y, -n0.x);
    let _tmp$6 = 1;
    while (true) {
      const k = _tmp$6;
      if (k < round_segments) {
        const theta = start_ang - 3.1415926535897931 * (k + 0) / (round_segments + 0);
        _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(poly, new _M0TP27ZSY22215gdsii6PointF(start_center.x + half_w * _M0FPC14math3cos(theta), start_center.y + half_w * _M0FPC14math3sin(theta)));
        _tmp$6 = k + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  if (!(poly.len === 0)) {
    if (0 >= poly.len) {
      $panic();
    }
    _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(poly, poly.buf[0]);
  }
  return poly;
}
function _M0MP27ZSY22215gdsii14FlattenOptions7default() {
  return new _M0TP27ZSY22215gdsii14FlattenOptions(-1, undefined, true, 16, false);
}
function _M0MP27ZSY22215gdsii14FlattenOptions11new_2einner(max_depth, layer_filter, include_paths_as_polygons, round_segments, allow_dangling) {
  return new _M0TP27ZSY22215gdsii14FlattenOptions(max_depth, layer_filter, include_paths_as_polygons, round_segments, allow_dangling);
}
function _M0MP27ZSY22215gdsii14FlattenOptions3new(max_depth$46$opt, layer_filter$46$opt, include_paths_as_polygons$46$opt, round_segments$46$opt, allow_dangling$46$opt) {
  let max_depth;
  if (max_depth$46$opt === undefined) {
    max_depth = -1;
  } else {
    const _Some = max_depth$46$opt;
    max_depth = _Some;
  }
  let layer_filter;
  if (layer_filter$46$opt.$tag === 1) {
    const _Some = layer_filter$46$opt;
    layer_filter = _Some._0;
  } else {
    layer_filter = undefined;
  }
  const include_paths_as_polygons = include_paths_as_polygons$46$opt === -1 ? true : include_paths_as_polygons$46$opt;
  let round_segments;
  if (round_segments$46$opt === undefined) {
    round_segments = 16;
  } else {
    const _Some = round_segments$46$opt;
    round_segments = _Some;
  }
  const allow_dangling = allow_dangling$46$opt === -1 ? false : allow_dangling$46$opt;
  return _M0MP27ZSY22215gdsii14FlattenOptions11new_2einner(max_depth, layer_filter, include_paths_as_polygons, round_segments, allow_dangling);
}
function _M0FP27ZSY22215gdsii14layer__allowed(filter, layer, datatype) {
  if (filter === undefined) {
    return true;
  } else {
    const _Some = filter;
    const _list = _Some;
    const _bind = _list.len;
    const _bind$2 = _list.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const pair = _bind$2[_];
        if (pair._0 === layer && pair._1 === datatype) {
          return true;
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return false;
  }
}
function _M0FP27ZSY22215gdsii17transform__points(t, pts) {
  const out = _M0MPC15array5Array13Array_2einnerGRP27ZSY22215gdsii16LayerDensityStatE(pts.len);
  const _bind = pts.len;
  const _bind$2 = pts.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const p = _bind$2[_];
      _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(out, _M0MP27ZSY22215gdsii11Transform2D5apply(t, new _M0TP27ZSY22215gdsii6PointF(p.x + 0, p.y + 0)));
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP27ZSY22215gdsii20transform__points__f(t, pts) {
  const out = _M0MPC15array5Array13Array_2einnerGRP27ZSY22215gdsii16LayerDensityStatE(pts.len);
  const _bind = pts.len;
  const _bind$2 = pts.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const p = _bind$2[_];
      _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(out, _M0MP27ZSY22215gdsii11Transform2D5apply(t, p));
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP27ZSY22215gdsii20update__bbox__points(cur, pts) {
  const _bind = _M0MP27ZSY22215gdsii4BBox12from__points(pts);
  if (_bind === undefined) {
    return cur;
  } else {
    const _Some = _bind;
    const _b = _Some;
    if (cur === undefined) {
      return _b;
    } else {
      const _Some$2 = cur;
      const _prev = _Some$2;
      return _M0MP27ZSY22215gdsii4BBox5union(_prev, _b);
    }
  }
}
function _M0FP27ZSY22215gdsii21flatten__cell_2einnerN5visitS5642(_env, cname, caller, cur_t, depth) {
  const bbox = _env._6;
  const texts = _env._5;
  const active_stack = _env._4;
  const polygons = _env._3;
  const cell_map = _env._2;
  const active_set = _env._1;
  const options = _env._0;
  if (_M0MPB3Map8containsGsbE(active_set, cname)) {
    const cyc = new _M0TPB5ArrayGsE([], 0);
    let copy = false;
    const _bind = active_stack.len;
    const _bind$2 = active_stack.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const s = _bind$2[_];
        if (s === cname) {
          copy = true;
        }
        if (copy) {
          _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(cyc, s);
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(cyc, cname);
    return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error44ZSY2221_2fgdsii_2eGdsError_2eCyclicReference(cyc));
  }
  const _bind = _M0MPB3Map3getGsRP27ZSY22215gdsii7GdsCellE(cell_map, cname);
  let cell;
  if (_bind === undefined) {
    if (options.allow_dangling) {
      return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
    } else {
      return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error46ZSY2221_2fgdsii_2eGdsError_2eDanglingReference(caller, cname));
    }
  } else {
    const _Some = _bind;
    cell = _Some;
  }
  _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(active_stack, cname);
  _M0MPB3Map3setGsbE(active_set, cname, true);
  const _bind$2 = cell.elements;
  const _bind$3 = _bind$2.len;
  const _bind$4 = _bind$2.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$3) {
      const elem = _bind$4[_];
      switch (elem.$tag) {
        case 0: {
          const _Boundary = elem;
          const _b = _Boundary._0;
          if (_M0FP27ZSY22215gdsii14layer__allowed(options.layer_filter, _b.layer, _b.datatype)) {
            const pts = _M0FP27ZSY22215gdsii17transform__points(cur_t, _b.points);
            bbox.val = _M0FP27ZSY22215gdsii20update__bbox__points(bbox.val, pts);
            _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(polygons, new _M0TP27ZSY22215gdsii11FlatPolygon(_b.layer, _b.datatype, pts, cname));
          }
          break;
        }
        case 5: {
          const _Box = elem;
          const _bx = _Box._0;
          if (_M0FP27ZSY22215gdsii14layer__allowed(options.layer_filter, _bx.layer, _bx.boxtype)) {
            const pts = _M0FP27ZSY22215gdsii17transform__points(cur_t, _bx.points);
            bbox.val = _M0FP27ZSY22215gdsii20update__bbox__points(bbox.val, pts);
            _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(polygons, new _M0TP27ZSY22215gdsii11FlatPolygon(_bx.layer, _bx.boxtype, pts, cname));
          }
          break;
        }
        case 1: {
          const _Path = elem;
          const _p = _Path._0;
          if (options.include_paths_as_polygons && _M0FP27ZSY22215gdsii14layer__allowed(options.layer_filter, _p.layer, _p.datatype)) {
            const local_poly = _M0FP27ZSY22215gdsii25path__to__polygon_2einner(_p, options.round_segments);
            if (!(local_poly.len === 0)) {
              const pts = _M0FP27ZSY22215gdsii20transform__points__f(cur_t, local_poly);
              bbox.val = _M0FP27ZSY22215gdsii20update__bbox__points(bbox.val, pts);
              _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(polygons, new _M0TP27ZSY22215gdsii11FlatPolygon(_p.layer, _p.datatype, pts, cname));
            }
          }
          break;
        }
        case 4: {
          const _Text = elem;
          const _t = _Text._0;
          if (_M0FP27ZSY22215gdsii14layer__allowed(options.layer_filter, _t.layer, _t.texttype)) {
            const pos = _M0MP27ZSY22215gdsii11Transform2D5apply(cur_t, new _M0TP27ZSY22215gdsii6PointF(_t.origin.x + 0, _t.origin.y + 0));
            _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(texts, new _M0TP27ZSY22215gdsii8FlatText(_t.layer, _t.texttype, pos, _t.text, _M0MPC16option6Option10unwrap__orGdE(_t.angle, 0), _M0MPC16option6Option10unwrap__orGdE(_t.mag, 1)));
          }
          break;
        }
        case 2: {
          const _Sref = elem;
          const _s = _Sref._0;
          if (options.max_depth < 0 || depth < options.max_depth) {
            const child_t = _M0MP27ZSY22215gdsii11Transform2D9from__gds(_s.strans, _s.mag, _s.angle, new _M0TP27ZSY22215gdsii6PointF(_s.origin.x + 0, _s.origin.y + 0));
            const _bind$5 = _M0FP27ZSY22215gdsii21flatten__cell_2einnerN5visitS5642(_env, _s.sname, cname, _M0MP27ZSY22215gdsii11Transform2D7compose(cur_t, child_t), depth + 1 | 0);
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _ok._0;
            } else {
              return _bind$5;
            }
          }
          break;
        }
        case 3: {
          const _Aref = elem;
          const _a = _Aref._0;
          if ((options.max_depth < 0 || depth < options.max_depth) && (_a.cols > 0 && _a.rows > 0)) {
            const c_f = _a.cols + 0;
            const r_f = _a.rows + 0;
            const ox = _a.origin.x + 0;
            const oy = _a.origin.y + 0;
            const col_dx = (_a.col_end.x + 0 - ox) / c_f;
            const col_dy = (_a.col_end.y + 0 - oy) / c_f;
            const row_dx = (_a.row_end.x + 0 - ox) / r_f;
            const row_dy = (_a.row_end.y + 0 - oy) / r_f;
            let _tmp$2 = 0;
            while (true) {
              const ic = _tmp$2;
              if (ic < _a.cols) {
                const ic_f = ic + 0;
                let _tmp$3 = 0;
                while (true) {
                  const ir = _tmp$3;
                  if (ir < _a.rows) {
                    const ir_f = ir + 0;
                    const inst_origin = _M0MP27ZSY22215gdsii6PointF3new(ox + ic_f * col_dx + ir_f * row_dx, oy + ic_f * col_dy + ir_f * row_dy);
                    const child_t = _M0MP27ZSY22215gdsii11Transform2D9from__gds(_a.strans, _a.mag, _a.angle, inst_origin);
                    const _bind$5 = _M0FP27ZSY22215gdsii21flatten__cell_2einnerN5visitS5642(_env, _a.sname, cname, _M0MP27ZSY22215gdsii11Transform2D7compose(cur_t, child_t), depth + 1 | 0);
                    if (_bind$5.$tag === 1) {
                      const _ok = _bind$5;
                      _ok._0;
                    } else {
                      return _bind$5;
                    }
                    _tmp$3 = ir + 1 | 0;
                    continue;
                  } else {
                    break;
                  }
                }
                _tmp$2 = ic + 1 | 0;
                continue;
              } else {
                break;
              }
            }
          }
          break;
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array3popGsE(active_stack);
  return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(_M0MPB3Map6removeGsbE(active_set, cname));
}
function _M0FP27ZSY22215gdsii21flatten__cell_2einner(lib, cell_name, options) {
  const _bind = [];
  const cell_map = _M0MPB3Map3MapGsRP27ZSY22215gdsii7GdsCellE(new _M0TPB9ArrayViewGUsRP27ZSY22215gdsii7GdsCellEE(_bind, 0, 0), undefined);
  const _bind$2 = lib.cells;
  const _bind$3 = _bind$2.len;
  const _bind$4 = _bind$2.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$3) {
      const c = _bind$4[_];
      if (!_M0MPB3Map8containsGsRP27ZSY22215gdsii7GdsCellE(cell_map, c.name)) {
        _M0MPB3Map3setGsRP27ZSY22215gdsii7GdsCellE(cell_map, c.name, c);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (!_M0MPB3Map8containsGsRP27ZSY22215gdsii7GdsCellE(cell_map, cell_name)) {
    return new _M0DTPC16result6ResultGRP27ZSY22215gdsii13FlattenedCellRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error46ZSY2221_2fgdsii_2eGdsError_2eDanglingReference("<root>", cell_name));
  }
  const polygons = new _M0TPB5ArrayGRP27ZSY22215gdsii11FlatPolygonE([], 0);
  const texts = new _M0TPB5ArrayGRP27ZSY22215gdsii8FlatTextE([], 0);
  const bbox = new _M0TPB8MutLocalGORP27ZSY22215gdsii4BBoxE(undefined);
  const active_stack = new _M0TPB5ArrayGsE([], 0);
  const _bind$5 = [];
  const active_set = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind$5, 0, 0), undefined);
  const _env = { _0: options, _1: active_set, _2: cell_map, _3: polygons, _4: active_stack, _5: texts, _6: bbox };
  const _bind$6 = _M0FP27ZSY22215gdsii21flatten__cell_2einnerN5visitS5642(_env, cell_name, "<root>", _M0MP27ZSY22215gdsii11Transform2D8identityN6recordS5412, 0);
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _ok._0;
  } else {
    return _bind$6;
  }
  return new _M0DTPC16result6ResultGRP27ZSY22215gdsii13FlattenedCellRP27ZSY22215gdsii8GdsErrorE2Ok(new _M0TP27ZSY22215gdsii13FlattenedCell(cell_name, polygons, texts, bbox.val));
}
function _M0FP27ZSY22215gdsii13flatten__cell(lib, cell_name, options$46$opt) {
  let options;
  if (options$46$opt === undefined) {
    options = _M0MP27ZSY22215gdsii14FlattenOptions7default();
  } else {
    const _Some = options$46$opt;
    options = _Some;
  }
  return _M0FP27ZSY22215gdsii21flatten__cell_2einner(lib, cell_name, options);
}
function _M0FP27ZSY22215gdsii13polygon__area(points) {
  const n = points.len;
  if (n < 3) {
    return 0;
  }
  let sum = 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < n) {
      const j = (i + 1 | 0) % n | 0;
      const _tmp$2 = sum;
      if (i < 0 || i >= points.len) {
        $panic();
      }
      const _tmp$3 = points.buf[i].x;
      if (j < 0 || j >= points.len) {
        $panic();
      }
      const _tmp$4 = _tmp$2 + _tmp$3 * points.buf[j].y;
      if (j < 0 || j >= points.len) {
        $panic();
      }
      const _tmp$5 = points.buf[j].x;
      if (i < 0 || i >= points.len) {
        $panic();
      }
      sum = _tmp$4 - _tmp$5 * points.buf[i].y;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return Math.abs(sum * 0.5);
}
function _M0FP27ZSY22215gdsii21clip__poly__halfplane(pts, inside, intersect) {
  if (pts.len === 0) {
    return new _M0TPB5ArrayGRP27ZSY22215gdsii6PointFE([], 0);
  }
  const out = new _M0TPB5ArrayGRP27ZSY22215gdsii6PointFE([], 0);
  const _bind = pts.len - 1 | 0;
  if (_bind < 0 || _bind >= pts.len) {
    $panic();
  }
  let prev = pts.buf[_bind];
  let prev_in = inside(prev);
  const _bind$2 = pts.len;
  const _bind$3 = pts.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const cur = _bind$3[_];
      const cur_in = inside(cur);
      if (cur_in) {
        if (!prev_in) {
          _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(out, intersect(prev, cur));
        }
        _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(out, cur);
      } else {
        if (prev_in) {
          _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(out, intersect(prev, cur));
        }
      }
      prev = cur;
      prev_in = cur_in;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP27ZSY22215gdsii23clip__polygon__to__bbox(pts, rect) {
  if (pts.len < 3) {
    return new _M0TPB5ArrayGRP27ZSY22215gdsii6PointFE([], 0);
  }
  let ring = new _M0TPB5ArrayGRP27ZSY22215gdsii6PointFE([], 0);
  const _bind = pts.len - 1 | 0;
  if (_bind < 0 || _bind >= pts.len) {
    $panic();
  }
  const last = pts.buf[_bind];
  if (0 >= pts.len) {
    $panic();
  }
  const first = pts.buf[0];
  const has_dup_close = pts.len >= 4 && (Math.abs(last.x - first.x) < 1e-012 && Math.abs(last.y - first.y) < 1e-012);
  const limit = has_dup_close ? pts.len - 1 | 0 : pts.len;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < limit) {
      const _tmp$2 = ring;
      if (i < 0 || i >= pts.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(_tmp$2, pts.buf[i]);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  ring = _M0FP27ZSY22215gdsii21clip__poly__halfplane(ring, (p) => p.x >= rect.min_x, (a, b) => {
    const t = (rect.min_x - a.x) / (b.x - a.x);
    return new _M0TP27ZSY22215gdsii6PointF(rect.min_x, a.y + t * (b.y - a.y));
  });
  ring = _M0FP27ZSY22215gdsii21clip__poly__halfplane(ring, (p) => p.x <= rect.max_x, (a, b) => {
    const t = (rect.max_x - a.x) / (b.x - a.x);
    return new _M0TP27ZSY22215gdsii6PointF(rect.max_x, a.y + t * (b.y - a.y));
  });
  ring = _M0FP27ZSY22215gdsii21clip__poly__halfplane(ring, (p) => p.y >= rect.min_y, (a, b) => {
    const t = (rect.min_y - a.y) / (b.y - a.y);
    return new _M0TP27ZSY22215gdsii6PointF(a.x + t * (b.x - a.x), rect.min_y);
  });
  ring = _M0FP27ZSY22215gdsii21clip__poly__halfplane(ring, (p) => p.y <= rect.max_y, (a, b) => {
    const t = (rect.max_y - a.y) / (b.y - a.y);
    return new _M0TP27ZSY22215gdsii6PointF(a.x + t * (b.x - a.x), rect.max_y);
  });
  return ring;
}
function _M0FP27ZSY22215gdsii24analyze__density_2einner(lib, cell_name, tile_cols, tile_rows) {
  const _bind = _M0FP27ZSY22215gdsii13flatten__cell(lib, cell_name, undefined);
  let flat;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    flat = _ok._0;
  } else {
    return _bind;
  }
  const um_per_dbu = lib.meters_per_dbu * 1000000;
  const dbu2_to_um2 = um_per_dbu * um_per_dbu;
  const _bind$2 = flat.bbox;
  let chip_area_dbu2;
  if (_bind$2 === undefined) {
    chip_area_dbu2 = 0;
  } else {
    const _Some = _bind$2;
    const _b = _Some;
    chip_area_dbu2 = _M0MP27ZSY22215gdsii4BBox4area(_b);
  }
  const chip_area_um2 = chip_area_dbu2 * dbu2_to_um2;
  const _bind$3 = [];
  const layer_counts = _M0MPB3Map3MapGUiiEiE(new _M0TPB9ArrayViewGUUiiEiEE(_bind$3, 0, 0), undefined);
  const _bind$4 = [];
  const layer_areas = _M0MPB3Map3MapGUiiEdE(new _M0TPB9ArrayViewGUUiiEdEE(_bind$4, 0, 0), undefined);
  const _bind$5 = [];
  const layer_bboxes = _M0MPB3Map3MapGUiiERP27ZSY22215gdsii4BBoxE(new _M0TPB9ArrayViewGUUiiERP27ZSY22215gdsii4BBoxEE(_bind$5, 0, 0), undefined);
  const poly_bboxes = _M0MPC15array5Array13Array_2einnerGORP27ZSY22215gdsii4BBoxE(flat.polygons.len);
  const _bind$6 = flat.polygons;
  const _bind$7 = _bind$6.len;
  const _bind$8 = _bind$6.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$7) {
      const poly = _bind$8[_];
      const key = { _0: poly.layer, _1: poly.datatype };
      const area = _M0FP27ZSY22215gdsii13polygon__area(poly.points);
      const pb = _M0MP27ZSY22215gdsii4BBox12from__points(poly.points);
      _M0MPC15array5Array4pushGORP27ZSY22215gdsii4BBoxE(poly_bboxes, pb);
      _M0MPB3Map3setGUiiEiE(layer_counts, key, _M0MPC16option6Option10unwrap__orGiE(_M0MPB3Map3getGUiiEiE(layer_counts, key), 0) + 1 | 0);
      _M0MPB3Map3setGUiiEdE(layer_areas, key, _M0MPC16option6Option10unwrap__orGdE(_M0MPB3Map3getGUiiEdE(layer_areas, key), 0) + area);
      if (pb === undefined) {
      } else {
        const _Some = pb;
        const _b = _Some;
        const _bind$9 = _M0MPB3Map3getGUiiERP27ZSY22215gdsii4BBoxE(layer_bboxes, key);
        let merged;
        if (_bind$9 === undefined) {
          merged = _b;
        } else {
          const _Some$2 = _bind$9;
          const _prev = _Some$2;
          merged = _M0MP27ZSY22215gdsii4BBox5union(_prev, _b);
        }
        _M0MPB3Map3setGUiiERP27ZSY22215gdsii4BBoxE(layer_bboxes, key, merged);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const keys = new _M0TPB5ArrayGUiiEE([], 0);
  const _it = _M0MPB3Map5iter2GUiiEiE(layer_counts);
  while (true) {
    const _bind$9 = _M0MPB5Iter24nextGUiiEiE(_it);
    if (_bind$9 === undefined) {
      break;
    } else {
      const _Some = _bind$9;
      const _x = _Some;
      const _k = _x._0;
      _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(keys, _k);
      continue;
    }
  }
  _M0MPC15array5Array8sort__byGUiiEE(keys, (a, b) => a._0 !== b._0 ? $compare_int(a._0, b._0) : $compare_int(a._1, b._1));
  const layers = _M0MPC15array5Array13Array_2einnerGRP27ZSY22215gdsii16LayerDensityStatE(keys.len);
  const _bind$9 = keys.len;
  const _bind$10 = keys.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$9) {
      const k = _bind$10[_];
      const a_dbu2 = _M0MPC16option6Option10unwrap__orGdE(_M0MPB3Map3getGUiiEdE(layer_areas, k), 0);
      const a_um2 = a_dbu2 * dbu2_to_um2;
      const ratio = chip_area_dbu2 > 0 ? a_dbu2 / chip_area_dbu2 : 0;
      _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(layers, new _M0TP27ZSY22215gdsii16LayerDensityStat(k._0, k._1, _M0MPC16option6Option10unwrap__orGiE(_M0MPB3Map3getGUiiEiE(layer_counts, k), 0), a_dbu2, a_um2, ratio, _M0MPB3Map3getGUiiERP27ZSY22215gdsii4BBoxE(layer_bboxes, k)));
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const tiles = new _M0TPB5ArrayGRP27ZSY22215gdsii11TileDensityE([], 0);
  let max_tile = 0;
  let min_tile = 0;
  const _bind$11 = flat.bbox;
  if (_bind$11 === undefined) {
  } else {
    const _Some = _bind$11;
    const _cb = _Some;
    if (chip_area_dbu2 > 0) {
      if (tile_cols > 0) {
        if (tile_rows > 0) {
          const tw = (_cb.max_x - _cb.min_x) / (tile_cols + 0);
          const th = (_cb.max_y - _cb.min_y) / (tile_rows + 0);
          const tile_area = tw * th;
          let first_tile = true;
          let _tmp$3 = 0;
          while (true) {
            const r = _tmp$3;
            if (r < tile_rows) {
              const y0 = _cb.min_y + (r + 0) * th;
              const y1 = r === (tile_rows - 1 | 0) ? _cb.max_y : y0 + th;
              let _tmp$4 = 0;
              while (true) {
                const c = _tmp$4;
                if (c < tile_cols) {
                  const x0 = _cb.min_x + (c + 0) * tw;
                  const x1 = c === (tile_cols - 1 | 0) ? _cb.max_x : x0 + tw;
                  const tbox = _M0MP27ZSY22215gdsii4BBox3new(x0, y0, x1, y1);
                  let covered = 0;
                  const _bind$12 = flat.polygons;
                  const _bind$13 = _bind$12.len;
                  const _bind$14 = _bind$12.buf;
                  let _tmp$5 = 0;
                  while (true) {
                    const idx = _tmp$5;
                    if (idx < _bind$13) {
                      const poly = _bind$14[idx];
                      _L: {
                        if (idx < 0 || idx >= poly_bboxes.len) {
                          $panic();
                        }
                        const _bind$15 = poly_bboxes.buf[idx];
                        if (_bind$15 === undefined) {
                        } else {
                          const _Some$2 = _bind$15;
                          const _pb = _Some$2;
                          if (_pb.max_x < tbox.min_x || (_pb.min_x > tbox.max_x || (_pb.max_y < tbox.min_y || _pb.min_y > tbox.max_y))) {
                            break _L;
                          }
                          const clipped = _M0FP27ZSY22215gdsii23clip__polygon__to__bbox(poly.points, tbox);
                          covered = covered + _M0FP27ZSY22215gdsii13polygon__area(clipped);
                        }
                        break _L;
                      }
                      _tmp$5 = idx + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                  const ratio = tile_area > 0 ? covered / tile_area : 0;
                  if (first_tile) {
                    max_tile = ratio;
                    min_tile = ratio;
                    first_tile = false;
                  } else {
                    if (ratio > max_tile) {
                      max_tile = ratio;
                    }
                    if (ratio < min_tile) {
                      min_tile = ratio;
                    }
                  }
                  _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(tiles, new _M0TP27ZSY22215gdsii11TileDensity(c, r, tbox, ratio));
                  _tmp$4 = c + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              _tmp$3 = r + 1 | 0;
              continue;
            } else {
              break;
            }
          }
        }
      }
    }
  }
  return new _M0DTPC16result6ResultGRP27ZSY22215gdsii13DensityReportRP27ZSY22215gdsii8GdsErrorE2Ok(new _M0TP27ZSY22215gdsii13DensityReport(cell_name, flat.bbox, chip_area_um2, layers, max_tile, min_tile, tiles));
}
function _M0FP27ZSY22215gdsii23filter__library__layers(lib, keep) {
  const _bind = [];
  const keep_set = _M0MPB3Map3MapGUiiEbE(new _M0TPB9ArrayViewGUUiiEbEE(_bind, 0, 0), undefined);
  const _bind$2 = keep.len;
  const _bind$3 = keep.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const pair = _bind$3[_];
      _M0MPB3Map3setGUiiEbE(keep_set, pair, true);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const new_cells = _M0MPC15array5Array13Array_2einnerGRP27ZSY22215gdsii16LayerDensityStatE(lib.cells.len);
  const _bind$4 = lib.cells;
  const _bind$5 = _bind$4.len;
  const _bind$6 = _bind$4.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$5) {
      const cell = _bind$6[_];
      const elems = new _M0TPB5ArrayGRP27ZSY22215gdsii10GdsElementE([], 0);
      const _bind$7 = cell.elements;
      const _bind$8 = _bind$7.len;
      const _bind$9 = _bind$7.buf;
      let _tmp$3 = 0;
      while (true) {
        const _$2 = _tmp$3;
        if (_$2 < _bind$8) {
          const e = _bind$9[_$2];
          let ok;
          switch (e.$tag) {
            case 0: {
              const _Boundary = e;
              const _b = _Boundary._0;
              ok = _M0MPB3Map8containsGUiiEbE(keep_set, { _0: _b.layer, _1: _b.datatype });
              break;
            }
            case 1: {
              const _Path = e;
              const _p = _Path._0;
              ok = _M0MPB3Map8containsGUiiEbE(keep_set, { _0: _p.layer, _1: _p.datatype });
              break;
            }
            case 4: {
              const _Text = e;
              const _t = _Text._0;
              ok = _M0MPB3Map8containsGUiiEbE(keep_set, { _0: _t.layer, _1: _t.texttype });
              break;
            }
            case 5: {
              const _Box = e;
              const _bx = _Box._0;
              ok = _M0MPB3Map8containsGUiiEbE(keep_set, { _0: _bx.layer, _1: _bx.boxtype });
              break;
            }
            case 6: {
              const _Node = e;
              const _nd = _Node._0;
              ok = _M0MPB3Map8containsGUiiEbE(keep_set, { _0: _nd.layer, _1: _nd.nodetype });
              break;
            }
            case 2: {
              ok = true;
              break;
            }
            default: {
              ok = true;
            }
          }
          if (ok) {
            _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(elems, e);
          }
          _tmp$3 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(new_cells, new _M0TP27ZSY22215gdsii7GdsCell(cell.name, cell.creation_time, cell.mod_time, elems));
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP27ZSY22215gdsii10GdsLibrary(lib.version, lib.name, lib.mod_time, lib.access_time, lib.user_unit_per_dbu, lib.meters_per_dbu, lib.reflibs, lib.fonts, lib.attrtable, lib.generations, new_cells);
}
function _M0FP27ZSY22215gdsii36clip__flattened__to__library_2einner(flat, user_unit_per_dbu, meters_per_dbu, lib_name, clip_bbox) {
  const elems = new _M0TPB5ArrayGRP27ZSY22215gdsii10GdsElementE([], 0);
  const _bind = flat.polygons;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const poly = _bind$3[_];
      let final_pts;
      if (clip_bbox === undefined) {
        final_pts = poly.points;
      } else {
        const _Some = clip_bbox;
        const _rect = _Some;
        final_pts = _M0FP27ZSY22215gdsii23clip__polygon__to__bbox(poly.points, _rect);
      }
      if (final_pts.len >= 3) {
        const int_pts = _M0MPC15array5Array13Array_2einnerGRP27ZSY22215gdsii16LayerDensityStatE(final_pts.len + 1 | 0);
        const _bind$4 = final_pts.len;
        const _bind$5 = final_pts.buf;
        let _tmp$2 = 0;
        while (true) {
          const _$2 = _tmp$2;
          if (_$2 < _bind$4) {
            const p = _bind$5[_$2];
            _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(int_pts, new _M0TP27ZSY22215gdsii5Point(_M0MPC16double6Double7to__int(_M0MPC16double6Double5round(p.x)), _M0MPC16double6Double7to__int(_M0MPC16double6Double5round(p.y))));
            _tmp$2 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        if (0 >= int_pts.len) {
          $panic();
        }
        const first = int_pts.buf[0];
        const _bind$6 = int_pts.len - 1 | 0;
        if (_bind$6 < 0 || _bind$6 >= int_pts.len) {
          $panic();
        }
        const last = int_pts.buf[_bind$6];
        if (_M0IP016_24default__implPB2Eq10not__equalGRP27ZSY22215gdsii5PointE(first, last)) {
          _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(int_pts, first);
        }
        _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(elems, new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary3new(poly.layer, poly.datatype, int_pts, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, undefined)));
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$4 = flat.texts;
  const _bind$5 = _bind$4.len;
  const _bind$6 = _bind$4.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$5) {
      const t = _bind$6[_];
      let keep_text;
      if (clip_bbox === undefined) {
        keep_text = true;
      } else {
        const _Some = clip_bbox;
        const _rect = _Some;
        keep_text = _M0MP27ZSY22215gdsii4BBox8contains(_rect, t.position);
      }
      if (keep_text) {
        _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(elems, new _M0DTP27ZSY22215gdsii10GdsElement4Text(_M0MP27ZSY22215gdsii4Text3new(t.layer, t.texttype, new _M0TP27ZSY22215gdsii5Point(_M0MPC16double6Double7to__int(_M0MPC16double6Double5round(t.position.x)), _M0MPC16double6Double7to__int(_M0MPC16double6Double5round(t.position.y))), t.text, _M0DTPC16option6OptionGORP27ZSY22215gdsii16TextPresentationE4None__, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGORP27ZSY22215gdsii6StransE4None__, t.mag !== 1 ? new _M0DTPC16option6OptionGdE4Some(t.mag) : _M0DTPC16option6OptionGdE4None__, t.angle !== 0 ? new _M0DTPC16option6OptionGdE4Some(t.angle) : _M0DTPC16option6OptionGdE4None__, _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, undefined)));
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0MP27ZSY22215gdsii10GdsLibrary3new(lib_name, undefined, new _M0DTPC16option6OptionGdE4Some(user_unit_per_dbu), new _M0DTPC16option6OptionGdE4Some(meters_per_dbu), undefined, undefined, undefined, undefined, _M0DTPC16option6OptionGOsE4None__, _M0DTPC16option6OptionGOiE4None__, new _M0TPB5ArrayGRP27ZSY22215gdsii7GdsCellE([_M0MP27ZSY22215gdsii7GdsCell3new(flat.name, elems, undefined, undefined)], 1));
}
function _M0FP27ZSY22215gdsii28clip__flattened__to__library(flat, user_unit_per_dbu, meters_per_dbu, lib_name$46$opt, clip_bbox$46$opt) {
  let lib_name;
  if (lib_name$46$opt === undefined) {
    lib_name = "EXPORT_LIB";
  } else {
    const _Some = lib_name$46$opt;
    lib_name = _Some;
  }
  let clip_bbox;
  if (clip_bbox$46$opt.$tag === 1) {
    const _Some = clip_bbox$46$opt;
    clip_bbox = _Some._0;
  } else {
    clip_bbox = undefined;
  }
  return _M0FP27ZSY22215gdsii36clip__flattened__to__library_2einner(flat, user_unit_per_dbu, meters_per_dbu, lib_name, clip_bbox);
}
function _M0MP27ZSY22215gdsii7DrcRule11new_2einner(rule_name, kind, layer, datatype, threshold_dbu, enclosing_layer, enclosing_datatype, message) {
  return new _M0TP27ZSY22215gdsii7DrcRule(rule_name, kind, layer, datatype, enclosing_layer, enclosing_datatype, threshold_dbu, message);
}
function _M0FP27ZSY22215gdsii25default__cmos__drc__rules() {
  return new _M0TPB5ArrayGRP27ZSY22215gdsii7DrcRuleE([_M0MP27ZSY22215gdsii7DrcRule11new_2einner("POLY.W.1", 0, 3, 0, 120, -1, 0, "Polysilicon minimum width >= 120 nm"), _M0MP27ZSY22215gdsii7DrcRule11new_2einner("POLY.S.1", 1, 3, 0, 160, -1, 0, "Polysilicon minimum spacing >= 160 nm"), _M0MP27ZSY22215gdsii7DrcRule11new_2einner("CO.W.1", 0, 6, 0, 100, -1, 0, "Contact minimum width >= 100 nm"), _M0MP27ZSY22215gdsii7DrcRule11new_2einner("CO.S.1", 1, 6, 0, 120, -1, 0, "Contact minimum spacing >= 120 nm"), _M0MP27ZSY22215gdsii7DrcRule11new_2einner("M1.W.1", 0, 7, 0, 80, -1, 0, "Metal1 minimum width >= 80 nm"), _M0MP27ZSY22215gdsii7DrcRule11new_2einner("M1.S.1", 1, 7, 0, 120, -1, 0, "Metal1 minimum spacing >= 120 nm"), _M0MP27ZSY22215gdsii7DrcRule11new_2einner("VIA1.W.1", 0, 8, 0, 100, -1, 0, "Via1 minimum width >= 100 nm"), _M0MP27ZSY22215gdsii7DrcRule11new_2einner("VIA1.S.1", 1, 8, 0, 120, -1, 0, "Via1 minimum spacing >= 120 nm"), _M0MP27ZSY22215gdsii7DrcRule11new_2einner("M2.W.1", 0, 9, 0, 80, -1, 0, "Metal2 minimum width >= 80 nm"), _M0MP27ZSY22215gdsii7DrcRule11new_2einner("M2.S.1", 1, 9, 0, 120, -1, 0, "Metal2 minimum spacing >= 120 nm"), _M0MP27ZSY22215gdsii7DrcRule11new_2einner("CO.E.M1", 2, 6, 0, 30, 7, 0, "Contact enclosure by Metal1 >= 30 nm"), _M0MP27ZSY22215gdsii7DrcRule11new_2einner("VIA1.E.M1", 2, 8, 0, 30, 7, 0, "Via1 enclosure by Metal1 >= 30 nm"), _M0MP27ZSY22215gdsii7DrcRule11new_2einner("VIA1.E.M2", 2, 8, 0, 30, 9, 0, "Via1 enclosure by Metal2 >= 30 nm")], 13);
}
function _M0FP27ZSY22215gdsii20sort__unique__coords(vals) {
  _M0MPC15array5Array8sort__byGdE(vals, (a, b) => $compare_float(a, b));
  const out = new _M0TPB5ArrayGdE([], 0);
  const _bind = vals.len;
  const _bind$2 = vals.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const v = _bind$2[_];
      let _tmp$2;
      if (out.len === 0) {
        _tmp$2 = true;
      } else {
        const _bind$3 = out.len - 1 | 0;
        if (_bind$3 < 0 || _bind$3 >= out.len) {
          $panic();
        }
        _tmp$2 = Math.abs(v - out.buf[_bind$3]) > 1e-006;
      }
      if (_tmp$2) {
        _M0MPC15array5Array4pushGdE(out, v);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP27ZSY22215gdsii22is__manhattan__polygon(pts) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if ((i + 1 | 0) < pts.len) {
      const _bind = i + 1 | 0;
      if (_bind < 0 || _bind >= pts.len) {
        $panic();
      }
      const _tmp$2 = pts.buf[_bind].x;
      if (i < 0 || i >= pts.len) {
        $panic();
      }
      const dx = Math.abs(_tmp$2 - pts.buf[i].x);
      const _bind$2 = i + 1 | 0;
      if (_bind$2 < 0 || _bind$2 >= pts.len) {
        $panic();
      }
      const _tmp$3 = pts.buf[_bind$2].y;
      if (i < 0 || i >= pts.len) {
        $panic();
      }
      const dy = Math.abs(_tmp$3 - pts.buf[i].y);
      if (dx > 1e-006 && dy > 1e-006) {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0FP27ZSY22215gdsii28measure__polygon__min__width(pts, bb) {
  if (!_M0FP27ZSY22215gdsii22is__manhattan__polygon(pts)) {
    const w = bb.max_x - bb.min_x;
    const h = bb.max_y - bb.min_y;
    return w < h ? w : h;
  }
  let min_w = bb.max_x - bb.min_x < bb.max_y - bb.min_y ? bb.max_x - bb.min_x : bb.max_y - bb.min_y;
  const xs_raw = _M0MPC15array5Array13Array_2einnerGdE(pts.len);
  const ys_raw = _M0MPC15array5Array13Array_2einnerGdE(pts.len);
  const _bind = pts.len;
  const _bind$2 = pts.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const p = _bind$2[_];
      _M0MPC15array5Array4pushGdE(xs_raw, p.x);
      _M0MPC15array5Array4pushGdE(ys_raw, p.y);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const xs = _M0FP27ZSY22215gdsii20sort__unique__coords(xs_raw);
  const ys = _M0FP27ZSY22215gdsii20sort__unique__coords(ys_raw);
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if ((i + 1 | 0) < xs.len) {
      if (i < 0 || i >= xs.len) {
        $panic();
      }
      const _tmp$3 = xs.buf[i];
      const _bind$3 = i + 1 | 0;
      if (_bind$3 < 0 || _bind$3 >= xs.len) {
        $panic();
      }
      const xm = 0.5 * (_tmp$3 + xs.buf[_bind$3]);
      const crossings = new _M0TPB5ArrayGdE([], 0);
      let _tmp$4 = 0;
      while (true) {
        const k = _tmp$4;
        if ((k + 1 | 0) < pts.len) {
          if (k < 0 || k >= pts.len) {
            $panic();
          }
          const a = pts.buf[k];
          const _bind$4 = k + 1 | 0;
          if (_bind$4 < 0 || _bind$4 >= pts.len) {
            $panic();
          }
          const b = pts.buf[_bind$4];
          if (Math.abs(a.y - b.y) <= 1e-006) {
            const lo = a.x < b.x ? a.x : b.x;
            const hi = a.x > b.x ? a.x : b.x;
            if (xm > lo && xm < hi) {
              _M0MPC15array5Array4pushGdE(crossings, a.y);
            }
          }
          _tmp$4 = k + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0MPC15array5Array8sort__byGdE(crossings, (u, v) => $compare_float(u, v));
      let j = 0;
      while (true) {
        if ((j + 1 | 0) < crossings.len) {
          const _bind$4 = j + 1 | 0;
          if (_bind$4 < 0 || _bind$4 >= crossings.len) {
            $panic();
          }
          const _tmp$5 = crossings.buf[_bind$4];
          const _bind$5 = j;
          if (_bind$5 < 0 || _bind$5 >= crossings.len) {
            $panic();
          }
          const span = _tmp$5 - crossings.buf[_bind$5];
          if (span > 1e-006 && span < min_w) {
            min_w = span;
          }
          j = j + 2 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$3 = 0;
  while (true) {
    const i = _tmp$3;
    if ((i + 1 | 0) < ys.len) {
      if (i < 0 || i >= ys.len) {
        $panic();
      }
      const _tmp$4 = ys.buf[i];
      const _bind$3 = i + 1 | 0;
      if (_bind$3 < 0 || _bind$3 >= ys.len) {
        $panic();
      }
      const ym = 0.5 * (_tmp$4 + ys.buf[_bind$3]);
      const crossings = new _M0TPB5ArrayGdE([], 0);
      let _tmp$5 = 0;
      while (true) {
        const k = _tmp$5;
        if ((k + 1 | 0) < pts.len) {
          if (k < 0 || k >= pts.len) {
            $panic();
          }
          const a = pts.buf[k];
          const _bind$4 = k + 1 | 0;
          if (_bind$4 < 0 || _bind$4 >= pts.len) {
            $panic();
          }
          const b = pts.buf[_bind$4];
          if (Math.abs(a.x - b.x) <= 1e-006) {
            const lo = a.y < b.y ? a.y : b.y;
            const hi = a.y > b.y ? a.y : b.y;
            if (ym > lo && ym < hi) {
              _M0MPC15array5Array4pushGdE(crossings, a.x);
            }
          }
          _tmp$5 = k + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0MPC15array5Array8sort__byGdE(crossings, (u, v) => $compare_float(u, v));
      let j = 0;
      while (true) {
        if ((j + 1 | 0) < crossings.len) {
          const _bind$4 = j + 1 | 0;
          if (_bind$4 < 0 || _bind$4 >= crossings.len) {
            $panic();
          }
          const _tmp$6 = crossings.buf[_bind$4];
          const _bind$5 = j;
          if (_bind$5 < 0 || _bind$5 >= crossings.len) {
            $panic();
          }
          const span = _tmp$6 - crossings.buf[_bind$5];
          if (span > 1e-006 && span < min_w) {
            min_w = span;
          }
          j = j + 2 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$3 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return min_w;
}
function _M0FP27ZSY22215gdsii26point__in__or__on__polygon(p, pts) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if ((i + 1 | 0) < pts.len) {
      if (i < 0 || i >= pts.len) {
        $panic();
      }
      const a = pts.buf[i];
      const _bind = i + 1 | 0;
      if (_bind < 0 || _bind >= pts.len) {
        $panic();
      }
      const b = pts.buf[_bind];
      const minx = a.x < b.x ? a.x : b.x;
      const maxx = a.x > b.x ? a.x : b.x;
      const miny = a.y < b.y ? a.y : b.y;
      const maxy = a.y > b.y ? a.y : b.y;
      if (p.x >= minx - 1e-006 && (p.x <= maxx + 1e-006 && (p.y >= miny - 1e-006 && p.y <= maxy + 1e-006))) {
        const cross = (b.x - a.x) * (p.y - a.y) - (b.y - a.y) * (p.x - a.x);
        if (Math.abs(cross) <= 0.0001) {
          return true;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let inside = false;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if ((i + 1 | 0) < pts.len) {
      if (i < 0 || i >= pts.len) {
        $panic();
      }
      const a = pts.buf[i];
      const _bind = i + 1 | 0;
      if (_bind < 0 || _bind >= pts.len) {
        $panic();
      }
      const b = pts.buf[_bind];
      const _p = a.y > p.y;
      const _p$2 = b.y > p.y;
      const cond = !(_p === _p$2);
      if (cond) {
        const x_int = (b.x - a.x) * (p.y - a.y) / (b.y - a.y) + a.x;
        if (p.x < x_int) {
          inside = !inside;
        }
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return inside;
}
function _M0FP27ZSY22215gdsii9bbox__gap(a, b) {
  const dx = a.max_x < b.min_x ? b.min_x - a.max_x : b.max_x < a.min_x ? a.min_x - b.max_x : 0;
  const dy = a.max_y < b.min_y ? b.min_y - a.max_y : b.max_y < a.min_y ? a.min_y - b.max_y : 0;
  const dist = Math.sqrt(dx * dx + dy * dy);
  const gx0 = a.max_x < b.min_x ? a.max_x : b.max_x < a.min_x ? b.max_x : a.min_x > b.min_x ? a.min_x : b.min_x;
  const gx1 = a.max_x < b.min_x ? b.min_x : b.max_x < a.min_x ? a.min_x : a.max_x < b.max_x ? a.max_x : b.max_x;
  const gy0 = a.max_y < b.min_y ? a.max_y : b.max_y < a.min_y ? b.max_y : a.min_y > b.min_y ? a.min_y : b.min_y;
  const gy1 = a.max_y < b.min_y ? b.min_y : b.max_y < a.min_y ? a.min_y : a.max_y < b.max_y ? a.max_y : b.max_y;
  return { _0: dist, _1: _M0MP27ZSY22215gdsii4BBox3new(gx0, gy0, gx1, gy1) };
}
function _M0FP27ZSY22215gdsii12insert__grid(grid, idx, bb, pad, cell_sz) {
  const ix0 = _M0MPC16double6Double7to__int(_M0MPC16double6Double5floor((bb.min_x - pad) / cell_sz));
  const ix1 = _M0MPC16double6Double7to__int(_M0MPC16double6Double5floor((bb.max_x + pad) / cell_sz));
  const iy0 = _M0MPC16double6Double7to__int(_M0MPC16double6Double5floor((bb.min_y - pad) / cell_sz));
  const iy1 = _M0MPC16double6Double7to__int(_M0MPC16double6Double5floor((bb.max_y + pad) / cell_sz));
  let _tmp = ix0;
  while (true) {
    const ix = _tmp;
    if (ix <= ix1) {
      let _tmp$2 = iy0;
      while (true) {
        const iy = _tmp$2;
        if (iy <= iy1) {
          const key = { _0: ix, _1: iy };
          const _bind = _M0MPB3Map3getGUiiERPB5ArrayGiEE(grid, key);
          if (_bind === undefined) {
            _M0MPB3Map3setGUiiERPB5ArrayGiEE(grid, key, new _M0TPB5ArrayGiE([idx], 1));
          } else {
            const _Some = _bind;
            const _arr = _Some;
            _M0MPC15array5Array4pushGiE(_arr, idx);
          }
          _tmp$2 = iy + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = ix + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP27ZSY22215gdsii11query__grid(grid, bb, pad, cell_sz) {
  const out = new _M0TPB5ArrayGiE([], 0);
  const _bind = [];
  const seen = _M0MPB3Map3MapGibE(new _M0TPB9ArrayViewGUibEE(_bind, 0, 0), undefined);
  const ix0 = _M0MPC16double6Double7to__int(_M0MPC16double6Double5floor((bb.min_x - pad) / cell_sz));
  const ix1 = _M0MPC16double6Double7to__int(_M0MPC16double6Double5floor((bb.max_x + pad) / cell_sz));
  const iy0 = _M0MPC16double6Double7to__int(_M0MPC16double6Double5floor((bb.min_y - pad) / cell_sz));
  const iy1 = _M0MPC16double6Double7to__int(_M0MPC16double6Double5floor((bb.max_y + pad) / cell_sz));
  let _tmp = ix0;
  while (true) {
    const ix = _tmp;
    if (ix <= ix1) {
      let _tmp$2 = iy0;
      while (true) {
        const iy = _tmp$2;
        if (iy <= iy1) {
          const _bind$2 = _M0MPB3Map3getGUiiERPB5ArrayGiEE(grid, { _0: ix, _1: iy });
          if (_bind$2 === undefined) {
          } else {
            const _Some = _bind$2;
            const _arr = _Some;
            const _bind$3 = _arr.len;
            const _bind$4 = _arr.buf;
            let _tmp$3 = 0;
            while (true) {
              const _ = _tmp$3;
              if (_ < _bind$3) {
                const cand = _bind$4[_];
                if (!_M0MPB3Map8containsGibE(seen, cand)) {
                  _M0MPB3Map3setGibE(seen, cand, true);
                  _M0MPC15array5Array4pushGiE(out, cand);
                }
                _tmp$3 = _ + 1 | 0;
                continue;
              } else {
                break;
              }
            }
          }
          _tmp$2 = iy + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = ix + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP27ZSY22215gdsii18check__drc_2einner(lib, cell_name, rules) {
  const _bind = _M0FP27ZSY22215gdsii21flatten__cell_2einner(lib, cell_name, _M0MP27ZSY22215gdsii14FlattenOptions3new(undefined, _M0DTPC16option6OptionGORPB5ArrayGUiiEEE4None__, -1, undefined, _M0FP27ZSY22215gdsii18check__drc_2einnerN6constrS6079));
  let flat;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    flat = _ok._0;
  } else {
    return _bind;
  }
  const _bind$2 = [];
  const by_layer = _M0MPB3Map3MapGUiiERPB5ArrayGUiRP27ZSY22215gdsii4BBoxEEE(new _M0TPB9ArrayViewGUUiiERPB5ArrayGUiRP27ZSY22215gdsii4BBoxEEEE(_bind$2, 0, 0), undefined);
  const _bind$3 = flat.polygons;
  const _bind$4 = _bind$3.len;
  const _bind$5 = _bind$3.buf;
  let _tmp = 0;
  while (true) {
    const idx = _tmp;
    if (idx < _bind$4) {
      const poly = _bind$5[idx];
      const _bind$6 = _M0MP27ZSY22215gdsii4BBox12from__points(poly.points);
      if (_bind$6 === undefined) {
      } else {
        const _Some = _bind$6;
        const _bb = _Some;
        const key = { _0: poly.layer, _1: poly.datatype };
        const _bind$7 = _M0MPB3Map3getGUiiERPB5ArrayGUiRP27ZSY22215gdsii4BBoxEEE(by_layer, key);
        if (_bind$7 === undefined) {
          _M0MPB3Map3setGUiiERPB5ArrayGUiRP27ZSY22215gdsii4BBoxEEE(by_layer, key, new _M0TPB5ArrayGUiRP27ZSY22215gdsii4BBoxEE([{ _0: idx, _1: _bb }], 1));
        } else {
          const _Some$2 = _bind$7;
          const _arr = _Some$2;
          _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(_arr, { _0: idx, _1: _bb });
        }
      }
      _tmp = idx + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const violations = new _M0TPB5ArrayGRP27ZSY22215gdsii12DrcViolationE([], 0);
  const _bind$6 = rules.len;
  const _bind$7 = rules.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$6) {
      const rule = _bind$7[_];
      _L: {
        const key = { _0: rule.layer, _1: rule.datatype };
        const items = _M0MPC16option6Option10unwrap__orGRPB5ArrayGRP27ZSY22215gdsii11FlatPolygonEE(_M0MPB3Map3getGUiiERPB5ArrayGUiRP27ZSY22215gdsii4BBoxEEE(by_layer, key), new _M0TPB5ArrayGUiRP27ZSY22215gdsii4BBoxEE([], 0));
        if (items.len === 0) {
          break _L;
        }
        const thresh = rule.threshold_dbu + 0;
        const _bind$8 = rule.kind;
        switch (_bind$8) {
          case 0: {
            const _bind$9 = items.len;
            const _bind$10 = items.buf;
            let _tmp$3 = 0;
            while (true) {
              const _$2 = _tmp$3;
              if (_$2 < _bind$9) {
                const item = _bind$10[_$2];
                const _pidx = item._0;
                const _bb = item._1;
                const _bind$11 = flat.polygons;
                if (_pidx < 0 || _pidx >= _bind$11.len) {
                  $panic();
                }
                const w = _M0FP27ZSY22215gdsii28measure__polygon__min__width(_bind$11.buf[_pidx].points, _bb);
                if (w < thresh - 1e-006) {
                  _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(violations, new _M0TP27ZSY22215gdsii12DrcViolation(rule.rule_name, 0, rule.layer, rule.datatype, w, rule.threshold_dbu, _bb, new _M0TPB5ArrayGiE([_pidx], 1), `${rule.rule_name}: width ${_M0MPC13int3Int18to__string_2einner(_M0MPC16double6Double7to__int(_M0MPC16double6Double5round(w)), 10)} DBU < ${_M0MPC13int3Int18to__string_2einner(rule.threshold_dbu, 10)} DBU`));
                }
                _tmp$3 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            break;
          }
          case 1: {
            const cell_sz = thresh > 50 ? thresh * 2 : 100;
            const _bind$11 = [];
            const grid = _M0MPB3Map3MapGUiiERPB5ArrayGiEE(new _M0TPB9ArrayViewGUUiiERPB5ArrayGiEEE(_bind$11, 0, 0), undefined);
            const _bind$12 = items.len;
            const _bind$13 = items.buf;
            let _tmp$4 = 0;
            while (true) {
              const local_i = _tmp$4;
              if (local_i < _bind$12) {
                const item = _bind$13[local_i];
                _M0FP27ZSY22215gdsii12insert__grid(grid, local_i, item._1, thresh, cell_sz);
                _tmp$4 = local_i + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const _bind$14 = items.len;
            const _bind$15 = items.buf;
            let _tmp$5 = 0;
            while (true) {
              const i = _tmp$5;
              if (i < _bind$14) {
                const item_a = _bind$15[i];
                const _pidx_a = item_a._0;
                const _bb_a = item_a._1;
                const cands = _M0FP27ZSY22215gdsii11query__grid(grid, _bb_a, thresh, cell_sz);
                const _bind$16 = cands.len;
                const _bind$17 = cands.buf;
                let _tmp$6 = 0;
                while (true) {
                  const _$2 = _tmp$6;
                  if (_$2 < _bind$16) {
                    const j = _bind$17[_$2];
                    _L$2: {
                      if (j <= i) {
                        break _L$2;
                      }
                      if (j < 0 || j >= items.len) {
                        $panic();
                      }
                      const _bind$18 = items.buf[j];
                      const _pidx_b = _bind$18._0;
                      const _bb_b = _bind$18._1;
                      const _bind$19 = _M0FP27ZSY22215gdsii9bbox__gap(_bb_a, _bb_b);
                      const _gap = _bind$19._0;
                      const _gap_box = _bind$19._1;
                      if (_gap > 1e-006 && _gap < thresh - 1e-006) {
                        _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(violations, new _M0TP27ZSY22215gdsii12DrcViolation(rule.rule_name, 1, rule.layer, rule.datatype, _gap, rule.threshold_dbu, _gap_box, new _M0TPB5ArrayGiE([_pidx_a, _pidx_b], 2), `${rule.rule_name}: spacing ${_M0MPC13int3Int18to__string_2einner(_M0MPC16double6Double7to__int(_M0MPC16double6Double5round(_gap)), 10)} DBU < ${_M0MPC13int3Int18to__string_2einner(rule.threshold_dbu, 10)} DBU`));
                      }
                      break _L$2;
                    }
                    _tmp$6 = _$2 + 1 | 0;
                    continue;
                  } else {
                    break;
                  }
                }
                _tmp$5 = i + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            break;
          }
          default: {
            const enc_key = { _0: rule.enclosing_layer, _1: rule.enclosing_datatype };
            const outers = _M0MPC16option6Option10unwrap__orGRPB5ArrayGRP27ZSY22215gdsii11FlatPolygonEE(_M0MPB3Map3getGUiiERPB5ArrayGUiRP27ZSY22215gdsii4BBoxEEE(by_layer, enc_key), new _M0TPB5ArrayGUiRP27ZSY22215gdsii4BBoxEE([], 0));
            const cell_sz$2 = thresh > 50 ? thresh * 4 : 200;
            const _bind$16 = [];
            const grid$2 = _M0MPB3Map3MapGUiiERPB5ArrayGiEE(new _M0TPB9ArrayViewGUUiiERPB5ArrayGiEEE(_bind$16, 0, 0), undefined);
            const _bind$17 = outers.len;
            const _bind$18 = outers.buf;
            let _tmp$6 = 0;
            while (true) {
              const oi = _tmp$6;
              if (oi < _bind$17) {
                const o_item = _bind$18[oi];
                _M0FP27ZSY22215gdsii12insert__grid(grid$2, oi, o_item._1, thresh, cell_sz$2);
                _tmp$6 = oi + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const _bind$19 = items.len;
            const _bind$20 = items.buf;
            let _tmp$7 = 0;
            while (true) {
              const _$2 = _tmp$7;
              if (_$2 < _bind$19) {
                const item = _bind$20[_$2];
                const _pidx = item._0;
                const _vb = item._1;
                const cands = _M0FP27ZSY22215gdsii11query__grid(grid$2, _vb, 1, cell_sz$2);
                const via_center = _M0MP27ZSY22215gdsii6PointF3new(0.5 * (_vb.min_x + _vb.max_x), 0.5 * (_vb.min_y + _vb.max_y));
                let best_margin = 0;
                let passed = false;
                const _bind$21 = cands.len;
                const _bind$22 = cands.buf;
                let _tmp$8 = 0;
                while (true) {
                  const _$3 = _tmp$8;
                  if (_$3 < _bind$21) {
                    const oi = _bind$22[_$3];
                    _L$2: {
                      if (oi < 0 || oi >= outers.len) {
                        $panic();
                      }
                      const _bind$23 = outers.buf[oi];
                      const _opidx = _bind$23._0;
                      const _ob = _bind$23._1;
                      const _bind$24 = flat.polygons;
                      if (_opidx < 0 || _opidx >= _bind$24.len) {
                        $panic();
                      }
                      const opts = _bind$24.buf[_opidx].points;
                      if (!_M0FP27ZSY22215gdsii26point__in__or__on__polygon(via_center, opts)) {
                        break _L$2;
                      }
                      const m_l = _vb.min_x - _ob.min_x;
                      const m_r = _ob.max_x - _vb.max_x;
                      const m_b = _vb.min_y - _ob.min_y;
                      const m_t = _ob.max_y - _vb.max_y;
                      let m = m_l;
                      if (m_r < m) {
                        m = m_r;
                      }
                      if (m_b < m) {
                        m = m_b;
                      }
                      if (m_t < m) {
                        m = m_t;
                      }
                      if (m >= thresh - 1e-006) {
                        const c0 = _M0MP27ZSY22215gdsii6PointF3new(_vb.min_x - thresh + 0.0001, _vb.min_y - thresh + 0.0001);
                        const c1 = _M0MP27ZSY22215gdsii6PointF3new(_vb.max_x + thresh - 0.0001, _vb.min_y - thresh + 0.0001);
                        const c2 = _M0MP27ZSY22215gdsii6PointF3new(_vb.max_x + thresh - 0.0001, _vb.max_y + thresh - 0.0001);
                        const c3 = _M0MP27ZSY22215gdsii6PointF3new(_vb.min_x - thresh + 0.0001, _vb.max_y + thresh - 0.0001);
                        if (_M0FP27ZSY22215gdsii26point__in__or__on__polygon(c0, opts) && (_M0FP27ZSY22215gdsii26point__in__or__on__polygon(c1, opts) && (_M0FP27ZSY22215gdsii26point__in__or__on__polygon(c2, opts) && _M0FP27ZSY22215gdsii26point__in__or__on__polygon(c3, opts)))) {
                          best_margin = m;
                          passed = true;
                          break;
                        }
                      } else {
                        if (m > best_margin) {
                          best_margin = m;
                        }
                      }
                      break _L$2;
                    }
                    _tmp$8 = _$3 + 1 | 0;
                    continue;
                  } else {
                    break;
                  }
                }
                const measured = best_margin < 0 ? 0 : best_margin;
                if (!passed) {
                  _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(violations, new _M0TP27ZSY22215gdsii12DrcViolation(rule.rule_name, 2, rule.layer, rule.datatype, measured, rule.threshold_dbu, _vb, new _M0TPB5ArrayGiE([_pidx], 1), `${rule.rule_name}: enclosure by (${_M0MPC13int3Int18to__string_2einner(rule.enclosing_layer, 10)},${_M0MPC13int3Int18to__string_2einner(rule.enclosing_datatype, 10)}) = ${_M0MPC13int3Int18to__string_2einner(_M0MPC16double6Double7to__int(_M0MPC16double6Double5round(measured)), 10)} DBU < ${_M0MPC13int3Int18to__string_2einner(rule.threshold_dbu, 10)} DBU`));
                }
                _tmp$7 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
          }
        }
        break _L;
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRP27ZSY22215gdsii9DrcReportRP27ZSY22215gdsii8GdsErrorE2Ok(new _M0TP27ZSY22215gdsii9DrcReport(cell_name, rules.len, violations.len, violations));
}
function _M0FP27ZSY22215gdsii10check__drc(lib, cell_name, rules$46$opt) {
  let rules;
  if (rules$46$opt === undefined) {
    rules = _M0FP27ZSY22215gdsii25default__cmos__drc__rules();
  } else {
    const _Some = rules$46$opt;
    rules = _Some;
  }
  return _M0FP27ZSY22215gdsii18check__drc_2einner(lib, cell_name, rules);
}
function _M0MP27ZSY22215gdsii11PendingElem3new(kind) {
  return new _M0TP27ZSY22215gdsii11PendingElem(kind, 0, 0, undefined, undefined, undefined, undefined, undefined, undefined, _M0DTPC16option6OptionGdE4None__, _M0DTPC16option6OptionGdE4None__, undefined, undefined, undefined, new _M0TPB5ArrayGRP27ZSY22215gdsii5PointE([], 0), undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP27ZSY22215gdsii8PropertyE([], 0));
}
function _M0FP27ZSY22215gdsii22parse__two__timestamps(payload, ctx) {
  if (payload.$tag === 2) {
    const _Int2s = payload;
    const _xs = _Int2s._0;
    if (_xs.len !== 12) {
      return new _M0DTPC16result6ResultGURP27ZSY22215gdsii9TimestampRP27ZSY22215gdsii9TimestampERP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error49ZSY2221_2fgdsii_2eGdsError_2eInvalidPayloadLength(`${ctx} requires 12 INT2 fields, got ${_M0MPC13int3Int18to__string_2einner(_xs.len, 10)}`));
    }
    if (0 >= _xs.len) {
      $panic();
    }
    const _tmp = _xs.buf[0];
    if (1 >= _xs.len) {
      $panic();
    }
    const _tmp$2 = _xs.buf[1];
    if (2 >= _xs.len) {
      $panic();
    }
    const _tmp$3 = _xs.buf[2];
    if (3 >= _xs.len) {
      $panic();
    }
    const _tmp$4 = _xs.buf[3];
    if (4 >= _xs.len) {
      $panic();
    }
    const _tmp$5 = _xs.buf[4];
    if (5 >= _xs.len) {
      $panic();
    }
    const t1 = _M0MP27ZSY22215gdsii9Timestamp3new(_tmp, _tmp$2, _tmp$3, _tmp$4, _tmp$5, _xs.buf[5]);
    if (6 >= _xs.len) {
      $panic();
    }
    const _tmp$6 = _xs.buf[6];
    if (7 >= _xs.len) {
      $panic();
    }
    const _tmp$7 = _xs.buf[7];
    if (8 >= _xs.len) {
      $panic();
    }
    const _tmp$8 = _xs.buf[8];
    if (9 >= _xs.len) {
      $panic();
    }
    const _tmp$9 = _xs.buf[9];
    if (10 >= _xs.len) {
      $panic();
    }
    const _tmp$10 = _xs.buf[10];
    if (11 >= _xs.len) {
      $panic();
    }
    const t2 = _M0MP27ZSY22215gdsii9Timestamp3new(_tmp$6, _tmp$7, _tmp$8, _tmp$9, _tmp$10, _xs.buf[11]);
    return new _M0DTPC16result6ResultGURP27ZSY22215gdsii9TimestampRP27ZSY22215gdsii9TimestampERP27ZSY22215gdsii8GdsErrorE2Ok({ _0: t1, _1: t2 });
  } else {
    return new _M0DTPC16result6ResultGURP27ZSY22215gdsii9TimestampRP27ZSY22215gdsii9TimestampERP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error45ZSY2221_2fgdsii_2eGdsError_2eUnexpectedRecord(`${ctx} expects INT2 timestamp payload`));
  }
}
function _M0FP27ZSY22215gdsii20expect__single__int2(payload, ctx) {
  if (payload.$tag === 2) {
    const _Int2s = payload;
    const _xs = _Int2s._0;
    if (_xs.len !== 1) {
      return new _M0DTPC16result6ResultGiRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error49ZSY2221_2fgdsii_2eGdsError_2eInvalidPayloadLength(`${ctx} requires 1 INT2 value, got ${_M0MPC13int3Int18to__string_2einner(_xs.len, 10)}`));
    }
    if (0 >= _xs.len) {
      $panic();
    }
    return new _M0DTPC16result6ResultGiRP27ZSY22215gdsii8GdsErrorE2Ok(_xs.buf[0]);
  } else {
    return new _M0DTPC16result6ResultGiRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error45ZSY2221_2fgdsii_2eGdsError_2eUnexpectedRecord(`${ctx} expects INT2 payload`));
  }
}
function _M0FP27ZSY22215gdsii20expect__single__int4(payload, ctx) {
  if (payload.$tag === 3) {
    const _Int4s = payload;
    const _xs = _Int4s._0;
    if (_xs.len !== 1) {
      return new _M0DTPC16result6ResultGiRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error49ZSY2221_2fgdsii_2eGdsError_2eInvalidPayloadLength(`${ctx} requires 1 INT4 value, got ${_M0MPC13int3Int18to__string_2einner(_xs.len, 10)}`));
    }
    if (0 >= _xs.len) {
      $panic();
    }
    return new _M0DTPC16result6ResultGiRP27ZSY22215gdsii8GdsErrorE2Ok(_xs.buf[0]);
  } else {
    return new _M0DTPC16result6ResultGiRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error45ZSY2221_2fgdsii_2eGdsError_2eUnexpectedRecord(`${ctx} expects INT4 payload`));
  }
}
function _M0FP27ZSY22215gdsii21expect__single__real8(payload, ctx) {
  if (payload.$tag === 4) {
    const _Real8s = payload;
    const _xs = _Real8s._0;
    if (_xs.len !== 1) {
      return new _M0DTPC16result6ResultGdRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error49ZSY2221_2fgdsii_2eGdsError_2eInvalidPayloadLength(`${ctx} requires 1 REAL8 value, got ${_M0MPC13int3Int18to__string_2einner(_xs.len, 10)}`));
    }
    if (0 >= _xs.len) {
      $panic();
    }
    return new _M0DTPC16result6ResultGdRP27ZSY22215gdsii8GdsErrorE2Ok(_xs.buf[0]);
  } else {
    return new _M0DTPC16result6ResultGdRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error45ZSY2221_2fgdsii_2eGdsError_2eUnexpectedRecord(`${ctx} expects REAL8 payload`));
  }
}
function _M0FP27ZSY22215gdsii13expect__ascii(payload, ctx) {
  if (payload.$tag === 5) {
    const _Ascii = payload;
    const _s = _Ascii._0;
    return new _M0DTPC16result6ResultGsRP27ZSY22215gdsii8GdsErrorE2Ok(_s);
  } else {
    return new _M0DTPC16result6ResultGsRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error45ZSY2221_2fgdsii_2eGdsError_2eUnexpectedRecord(`${ctx} expects ASCII payload`));
  }
}
function _M0FP27ZSY22215gdsii16expect__bitarray(payload, ctx) {
  if (payload.$tag === 1) {
    const _BitArray = payload;
    const _b = _BitArray._0;
    return new _M0DTPC16result6ResultGiRP27ZSY22215gdsii8GdsErrorE2Ok(_b);
  } else {
    return new _M0DTPC16result6ResultGiRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error45ZSY2221_2fgdsii_2eGdsError_2eUnexpectedRecord(`${ctx} expects BIT_ARRAY payload`));
  }
}
function _M0FP27ZSY22215gdsii17finalize__element(e) {
  const _bind = e.pending_propattr;
  if (_bind === undefined) {
  } else {
    const _Some = _bind;
    const _attr = _Some;
    return new _M0DTPC16result6ResultGRP27ZSY22215gdsii10GdsElementRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error50ZSY2221_2fgdsii_2eGdsError_2eMissingRequiredRecord(`PROPATTR ${_M0MPC13int3Int18to__string_2einner(_attr, 10)} missing matching PROPVALUE`));
  }
  const _bind$2 = e.kind;
  switch (_bind$2) {
    case 0: {
      const _p = e.points;
      if (_p.len === 0) {
        return new _M0DTPC16result6ResultGRP27ZSY22215gdsii10GdsElementRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error50ZSY2221_2fgdsii_2eGdsError_2eMissingRequiredRecord("BOUNDARY missing XY coordinates"));
      }
      return new _M0DTPC16result6ResultGRP27ZSY22215gdsii10GdsElementRP27ZSY22215gdsii8GdsErrorE2Ok(new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(new _M0TP27ZSY22215gdsii8Boundary(e.layer, e.sub_type, e.points, e.elflags, e.plex, e.properties)));
    }
    case 1: {
      const _p$2 = e.points;
      if (_p$2.len === 0) {
        return new _M0DTPC16result6ResultGRP27ZSY22215gdsii10GdsElementRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error50ZSY2221_2fgdsii_2eGdsError_2eMissingRequiredRecord("PATH missing XY coordinates"));
      }
      return new _M0DTPC16result6ResultGRP27ZSY22215gdsii10GdsElementRP27ZSY22215gdsii8GdsErrorE2Ok(new _M0DTP27ZSY22215gdsii10GdsElement4Path(new _M0TP27ZSY22215gdsii4Path(e.layer, e.sub_type, _M0MPC16option6Option10unwrap__orGiE(e.path_type, 0), _M0MPC16option6Option10unwrap__orGiE(e.width, 0), e.bgn_extn, e.end_extn, e.points, e.elflags, e.plex, e.properties)));
    }
    case 2: {
      const _bind$3 = e.sname;
      let sname;
      if (_bind$3 === undefined) {
        return new _M0DTPC16result6ResultGRP27ZSY22215gdsii10GdsElementRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error50ZSY2221_2fgdsii_2eGdsError_2eMissingRequiredRecord("SREF missing SNAME"));
      } else {
        const _Some = _bind$3;
        sname = _Some;
      }
      if (e.points.len !== 1) {
        return new _M0DTPC16result6ResultGRP27ZSY22215gdsii10GdsElementRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error49ZSY2221_2fgdsii_2eGdsError_2eInvalidPayloadLength(`SREF XY requires 1 point, got ${_M0MPC13int3Int18to__string_2einner(e.points.len, 10)}`));
      }
      const _tmp = e.strans;
      const _tmp$2 = e.mag;
      const _tmp$3 = e.angle;
      const _bind$4 = e.points;
      if (0 >= _bind$4.len) {
        $panic();
      }
      return new _M0DTPC16result6ResultGRP27ZSY22215gdsii10GdsElementRP27ZSY22215gdsii8GdsErrorE2Ok(new _M0DTP27ZSY22215gdsii10GdsElement4Sref(new _M0TP27ZSY22215gdsii4Sref(sname, _tmp, _tmp$2, _tmp$3, _bind$4.buf[0], e.elflags, e.plex, e.properties)));
    }
    case 3: {
      const _bind$5 = e.sname;
      let sname$2;
      if (_bind$5 === undefined) {
        return new _M0DTPC16result6ResultGRP27ZSY22215gdsii10GdsElementRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error50ZSY2221_2fgdsii_2eGdsError_2eMissingRequiredRecord("AREF missing SNAME"));
      } else {
        const _Some = _bind$5;
        sname$2 = _Some;
      }
      _L: {
        const _bind$6 = e.cols;
        const _bind$7 = e.rows;
        if (_bind$6 === undefined) {
          break _L;
        } else {
          const _Some = _bind$6;
          const _c = _Some;
          if (_bind$7 === undefined) {
            break _L;
          } else {
            const _Some$2 = _bind$7;
            const _r = _Some$2;
            if (e.points.len !== 3) {
              return new _M0DTPC16result6ResultGRP27ZSY22215gdsii10GdsElementRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error49ZSY2221_2fgdsii_2eGdsError_2eInvalidPayloadLength(`AREF XY requires 3 points, got ${_M0MPC13int3Int18to__string_2einner(e.points.len, 10)}`));
            }
            const _tmp$4 = e.strans;
            const _tmp$5 = e.mag;
            const _tmp$6 = e.angle;
            const _bind$8 = e.points;
            if (0 >= _bind$8.len) {
              $panic();
            }
            const _tmp$7 = _bind$8.buf[0];
            const _bind$9 = e.points;
            if (1 >= _bind$9.len) {
              $panic();
            }
            const _tmp$8 = _bind$9.buf[1];
            const _bind$10 = e.points;
            if (2 >= _bind$10.len) {
              $panic();
            }
            return new _M0DTPC16result6ResultGRP27ZSY22215gdsii10GdsElementRP27ZSY22215gdsii8GdsErrorE2Ok(new _M0DTP27ZSY22215gdsii10GdsElement4Aref(new _M0TP27ZSY22215gdsii4Aref(sname$2, _tmp$4, _tmp$5, _tmp$6, _c, _r, _tmp$7, _tmp$8, _bind$10.buf[2], e.elflags, e.plex, e.properties)));
          }
        }
      }
      return new _M0DTPC16result6ResultGRP27ZSY22215gdsii10GdsElementRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error50ZSY2221_2fgdsii_2eGdsError_2eMissingRequiredRecord("AREF missing COLROW"));
    }
    case 4: {
      const _bind$6 = e.text;
      let text;
      if (_bind$6 === undefined) {
        return new _M0DTPC16result6ResultGRP27ZSY22215gdsii10GdsElementRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error50ZSY2221_2fgdsii_2eGdsError_2eMissingRequiredRecord("TEXT missing STRING"));
      } else {
        const _Some = _bind$6;
        text = _Some;
      }
      if (e.points.len !== 1) {
        return new _M0DTPC16result6ResultGRP27ZSY22215gdsii10GdsElementRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error49ZSY2221_2fgdsii_2eGdsError_2eInvalidPayloadLength(`TEXT XY requires 1 point, got ${_M0MPC13int3Int18to__string_2einner(e.points.len, 10)}`));
      }
      const _tmp$4 = e.layer;
      const _tmp$5 = e.sub_type;
      const _tmp$6 = e.presentation;
      const _tmp$7 = e.path_type;
      const _tmp$8 = e.width;
      const _tmp$9 = e.strans;
      const _tmp$10 = e.mag;
      const _tmp$11 = e.angle;
      const _bind$7 = e.points;
      if (0 >= _bind$7.len) {
        $panic();
      }
      return new _M0DTPC16result6ResultGRP27ZSY22215gdsii10GdsElementRP27ZSY22215gdsii8GdsErrorE2Ok(new _M0DTP27ZSY22215gdsii10GdsElement4Text(new _M0TP27ZSY22215gdsii4Text(_tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$8, _tmp$9, _tmp$10, _tmp$11, _bind$7.buf[0], text, e.elflags, e.plex, e.properties)));
    }
    case 5: {
      const _p$3 = e.points;
      if (_p$3.len === 0) {
        return new _M0DTPC16result6ResultGRP27ZSY22215gdsii10GdsElementRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error50ZSY2221_2fgdsii_2eGdsError_2eMissingRequiredRecord("BOX missing XY coordinates"));
      }
      return new _M0DTPC16result6ResultGRP27ZSY22215gdsii10GdsElementRP27ZSY22215gdsii8GdsErrorE2Ok(new _M0DTP27ZSY22215gdsii10GdsElement3Box(new _M0TP27ZSY22215gdsii3Box(e.layer, e.sub_type, e.points, e.elflags, e.plex, e.properties)));
    }
    default: {
      const _p$4 = e.points;
      if (_p$4.len === 0) {
        return new _M0DTPC16result6ResultGRP27ZSY22215gdsii10GdsElementRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error50ZSY2221_2fgdsii_2eGdsError_2eMissingRequiredRecord("NODE missing XY coordinates"));
      }
      return new _M0DTPC16result6ResultGRP27ZSY22215gdsii10GdsElementRP27ZSY22215gdsii8GdsErrorE2Ok(new _M0DTP27ZSY22215gdsii10GdsElement4Node(new _M0TP27ZSY22215gdsii4Node(e.layer, e.sub_type, e.points, e.elflags, e.plex, e.properties)));
    }
  }
}
function _M0MP27ZSY22215gdsii14DecoderMachine3new() {
  return new _M0TP27ZSY22215gdsii14DecoderMachine(0, 600, _M0MP27ZSY22215gdsii9Timestamp7defaultN6recordS4694, _M0MP27ZSY22215gdsii9Timestamp7defaultN6recordS4694, undefined, 0.001, 1e-009, new _M0TPB5ArrayGsE([], 0), new _M0TPB5ArrayGsE([], 0), undefined, undefined, new _M0TPB5ArrayGRP27ZSY22215gdsii7GdsCellE([], 0), undefined, _M0MP27ZSY22215gdsii9Timestamp7defaultN6recordS4694, _M0MP27ZSY22215gdsii9Timestamp7defaultN6recordS4694, new _M0TPB5ArrayGRP27ZSY22215gdsii10GdsElementE([], 0), undefined, false);
}
function _M0MP27ZSY22215gdsii14DecoderMachine4step(self, rec) {
  if (self.seen_endlib) {
    return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error45ZSY2221_2fgdsii_2eGdsError_2eUnexpectedRecord(`Unexpected record after ENDLIB: ${_M0FPC15debug10to__stringGRP27ZSY22215gdsii10RecordTypeE(rec.record_type)}`));
  }
  const _bind = self.state;
  switch (_bind) {
    case 0: {
      const _bind$2 = rec.record_type;
      if (_bind$2.$tag === 0) {
        const _bind$3 = _M0FP27ZSY22215gdsii20expect__single__int2(rec.payload, "HEADER");
        let _tmp;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp = _ok._0;
        } else {
          return _bind$3;
        }
        self.version = _tmp;
        self.state = 1;
        return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
      } else {
        return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error45ZSY2221_2fgdsii_2eGdsError_2eUnexpectedRecord(`Expected HEADER, got ${_M0FPC15debug10to__stringGRP27ZSY22215gdsii10RecordTypeE(rec.record_type)}`));
      }
    }
    case 1: {
      const _bind$3 = rec.record_type;
      if (_bind$3.$tag === 1) {
        const _bind$4 = _M0FP27ZSY22215gdsii22parse__two__timestamps(rec.payload, "BGNLIB");
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          return _bind$4;
        }
        const _m = _bind$5._0;
        const _a = _bind$5._1;
        self.mod_time = _m;
        self.access_time = _a;
        self.state = 2;
        return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
      } else {
        return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error45ZSY2221_2fgdsii_2eGdsError_2eUnexpectedRecord(`Expected BGNLIB, got ${_M0FPC15debug10to__stringGRP27ZSY22215gdsii10RecordTypeE(rec.record_type)}`));
      }
    }
    case 2: {
      const _bind$4 = rec.record_type;
      switch (_bind$4.$tag) {
        case 2: {
          const _bind$5 = _M0FP27ZSY22215gdsii13expect__ascii(rec.payload, "LIBNAME");
          let _tmp;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp = _ok._0;
          } else {
            return _bind$5;
          }
          self.libname = _tmp;
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
        }
        case 31: {
          const _tmp$2 = self.reflibs;
          const _bind$6 = _M0FP27ZSY22215gdsii13expect__ascii(rec.payload, "REFLIBS");
          let _tmp$3;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$3 = _ok._0;
          } else {
            return _bind$6;
          }
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(_M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(_tmp$2, _tmp$3));
        }
        case 32: {
          const _tmp$4 = self.fonts;
          const _bind$7 = _M0FP27ZSY22215gdsii13expect__ascii(rec.payload, "FONTS");
          let _tmp$5;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$5 = _ok._0;
          } else {
            return _bind$7;
          }
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(_M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(_tmp$4, _tmp$5));
        }
        case 35: {
          const _bind$8 = _M0FP27ZSY22215gdsii13expect__ascii(rec.payload, "ATTRTABLE");
          let _tmp$6;
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _tmp$6 = _ok._0;
          } else {
            return _bind$8;
          }
          self.attrtable = _tmp$6;
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
        }
        case 34: {
          const _bind$9 = _M0FP27ZSY22215gdsii20expect__single__int2(rec.payload, "GENERATIONS");
          let _tmp$7;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _tmp$7 = _ok._0;
          } else {
            return _bind$9;
          }
          self.generations = _tmp$7;
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
        }
        case 57: {
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
        }
        case 58: {
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
        }
        case 59: {
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
        }
        case 54: {
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
        }
        case 55: {
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
        }
        case 56: {
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
        }
        case 3: {
          const _bind$10 = rec.payload;
          if (_bind$10.$tag === 4) {
            const _Real8s = _bind$10;
            const _xs = _Real8s._0;
            if (_xs.len !== 2) {
              return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error49ZSY2221_2fgdsii_2eGdsError_2eInvalidPayloadLength(`UNITS requires 2 REAL8 values, got ${_M0MPC13int3Int18to__string_2einner(_xs.len, 10)}`));
            }
            if (0 >= _xs.len) {
              $panic();
            }
            self.user_unit_per_dbu = _xs.buf[0];
            if (1 >= _xs.len) {
              $panic();
            }
            self.meters_per_dbu = _xs.buf[1];
          } else {
            return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error45ZSY2221_2fgdsii_2eGdsError_2eUnexpectedRecord("UNITS expects REAL8 payload"));
          }
          self.state = 3;
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
        }
        default: {
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error45ZSY2221_2fgdsii_2eGdsError_2eUnexpectedRecord(`Unexpected record in library header: ${_M0FPC15debug10to__stringGRP27ZSY22215gdsii10RecordTypeE(rec.record_type)}`));
        }
      }
    }
    case 3: {
      const _bind$11 = rec.record_type;
      switch (_bind$11.$tag) {
        case 54: {
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
        }
        case 55: {
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
        }
        case 56: {
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
        }
        case 5: {
          const _bind$12 = _M0FP27ZSY22215gdsii22parse__two__timestamps(rec.payload, "BGNSTR");
          let _bind$13;
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            _bind$13 = _ok._0;
          } else {
            return _bind$12;
          }
          const _ct = _bind$13._0;
          const _mt = _bind$13._1;
          self.cur_cell_ctime = _ct;
          self.cur_cell_mtime = _mt;
          self.cur_cell_name = undefined;
          self.cur_cell_elements = new _M0TPB5ArrayGRP27ZSY22215gdsii10GdsElementE([], 0);
          self.state = 4;
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
        }
        case 4: {
          self.seen_endlib = true;
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
        }
        default: {
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error45ZSY2221_2fgdsii_2eGdsError_2eUnexpectedRecord(`Expected BGNSTR or ENDLIB, got ${_M0FPC15debug10to__stringGRP27ZSY22215gdsii10RecordTypeE(rec.record_type)}`));
        }
      }
    }
    case 4: {
      const _bind$14 = rec.record_type;
      switch (_bind$14.$tag) {
        case 6: {
          const _bind$15 = _M0FP27ZSY22215gdsii13expect__ascii(rec.payload, "STRNAME");
          let _tmp$8;
          if (_bind$15.$tag === 1) {
            const _ok = _bind$15;
            _tmp$8 = _ok._0;
          } else {
            return _bind$15;
          }
          self.cur_cell_name = _tmp$8;
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
        }
        case 52: {
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
        }
        case 8: {
          self.cur_elem = _M0MP27ZSY22215gdsii11PendingElem3new(0);
          self.state = 5;
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
        }
        case 9: {
          self.cur_elem = _M0MP27ZSY22215gdsii11PendingElem3new(1);
          self.state = 5;
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
        }
        case 10: {
          self.cur_elem = _M0MP27ZSY22215gdsii11PendingElem3new(2);
          self.state = 5;
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
        }
        case 11: {
          self.cur_elem = _M0MP27ZSY22215gdsii11PendingElem3new(3);
          self.state = 5;
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
        }
        case 12: {
          self.cur_elem = _M0MP27ZSY22215gdsii11PendingElem3new(4);
          self.state = 5;
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
        }
        case 45: {
          self.cur_elem = _M0MP27ZSY22215gdsii11PendingElem3new(5);
          self.state = 5;
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
        }
        case 21: {
          self.cur_elem = _M0MP27ZSY22215gdsii11PendingElem3new(6);
          self.state = 5;
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
        }
        case 7: {
          const _bind$16 = self.cur_cell_name;
          let cname;
          if (_bind$16 === undefined) {
            return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error50ZSY2221_2fgdsii_2eGdsError_2eMissingRequiredRecord("Structure missing STRNAME before ENDSTR"));
          } else {
            const _Some = _bind$16;
            cname = _Some;
          }
          _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(self.cells, new _M0TP27ZSY22215gdsii7GdsCell(cname, self.cur_cell_ctime, self.cur_cell_mtime, self.cur_cell_elements));
          self.cur_cell_name = undefined;
          self.cur_cell_elements = new _M0TPB5ArrayGRP27ZSY22215gdsii10GdsElementE([], 0);
          self.state = 3;
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
        }
        default: {
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error45ZSY2221_2fgdsii_2eGdsError_2eUnexpectedRecord(`Unexpected record inside cell: ${_M0FPC15debug10to__stringGRP27ZSY22215gdsii10RecordTypeE(rec.record_type)}`));
        }
      }
    }
    default: {
      const _bind$17 = self.cur_elem;
      let elem;
      if (_bind$17 === undefined) {
        return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error45ZSY2221_2fgdsii_2eGdsError_2eUnexpectedRecord("Internal decoder state error: missing element"));
      } else {
        const _Some = _bind$17;
        elem = _Some;
      }
      const _bind$18 = rec.record_type;
      switch (_bind$18.$tag) {
        case 38: {
          const _bind$19 = _M0FP27ZSY22215gdsii16expect__bitarray(rec.payload, "ELFLAGS");
          let _tmp$9;
          if (_bind$19.$tag === 1) {
            const _ok = _bind$19;
            _tmp$9 = _ok._0;
          } else {
            return _bind$19;
          }
          elem.elflags = _tmp$9;
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
        }
        case 47: {
          const _bind$20 = _M0FP27ZSY22215gdsii20expect__single__int4(rec.payload, "PLEX");
          let _tmp$10;
          if (_bind$20.$tag === 1) {
            const _ok = _bind$20;
            _tmp$10 = _ok._0;
          } else {
            return _bind$20;
          }
          elem.plex = _tmp$10;
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
        }
        case 13: {
          const _bind$21 = _M0FP27ZSY22215gdsii20expect__single__int2(rec.payload, "LAYER");
          let _tmp$11;
          if (_bind$21.$tag === 1) {
            const _ok = _bind$21;
            _tmp$11 = _ok._0;
          } else {
            return _bind$21;
          }
          elem.layer = _tmp$11;
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
        }
        case 14: {
          const _bind$22 = _M0FP27ZSY22215gdsii20expect__single__int2(rec.payload, "DATATYPE");
          let _tmp$12;
          if (_bind$22.$tag === 1) {
            const _ok = _bind$22;
            _tmp$12 = _ok._0;
          } else {
            return _bind$22;
          }
          elem.sub_type = _tmp$12;
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
        }
        case 22: {
          const _bind$23 = _M0FP27ZSY22215gdsii20expect__single__int2(rec.payload, "TEXTTYPE");
          let _tmp$13;
          if (_bind$23.$tag === 1) {
            const _ok = _bind$23;
            _tmp$13 = _ok._0;
          } else {
            return _bind$23;
          }
          elem.sub_type = _tmp$13;
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
        }
        case 46: {
          const _bind$24 = _M0FP27ZSY22215gdsii20expect__single__int2(rec.payload, "BOXTYPE");
          let _tmp$14;
          if (_bind$24.$tag === 1) {
            const _ok = _bind$24;
            _tmp$14 = _ok._0;
          } else {
            return _bind$24;
          }
          elem.sub_type = _tmp$14;
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
        }
        case 42: {
          const _bind$25 = _M0FP27ZSY22215gdsii20expect__single__int2(rec.payload, "NODETYPE");
          let _tmp$15;
          if (_bind$25.$tag === 1) {
            const _ok = _bind$25;
            _tmp$15 = _ok._0;
          } else {
            return _bind$25;
          }
          elem.sub_type = _tmp$15;
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
        }
        case 33: {
          const _bind$26 = _M0FP27ZSY22215gdsii20expect__single__int2(rec.payload, "PATHTYPE");
          let _tmp$16;
          if (_bind$26.$tag === 1) {
            const _ok = _bind$26;
            _tmp$16 = _ok._0;
          } else {
            return _bind$26;
          }
          elem.path_type = _tmp$16;
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
        }
        case 15: {
          const _bind$27 = _M0FP27ZSY22215gdsii20expect__single__int4(rec.payload, "WIDTH");
          let _tmp$17;
          if (_bind$27.$tag === 1) {
            const _ok = _bind$27;
            _tmp$17 = _ok._0;
          } else {
            return _bind$27;
          }
          elem.width = _tmp$17;
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
        }
        case 48: {
          const _bind$28 = _M0FP27ZSY22215gdsii20expect__single__int4(rec.payload, "BGNEXTN");
          let _tmp$18;
          if (_bind$28.$tag === 1) {
            const _ok = _bind$28;
            _tmp$18 = _ok._0;
          } else {
            return _bind$28;
          }
          elem.bgn_extn = _tmp$18;
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
        }
        case 49: {
          const _bind$29 = _M0FP27ZSY22215gdsii20expect__single__int4(rec.payload, "ENDEXTN");
          let _tmp$19;
          if (_bind$29.$tag === 1) {
            const _ok = _bind$29;
            _tmp$19 = _ok._0;
          } else {
            return _bind$29;
          }
          elem.end_extn = _tmp$19;
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
        }
        case 23: {
          const _bind$30 = _M0FP27ZSY22215gdsii16expect__bitarray(rec.payload, "PRESENTATION");
          let _tmp$20;
          if (_bind$30.$tag === 1) {
            const _ok = _bind$30;
            _tmp$20 = _ok._0;
          } else {
            return _bind$30;
          }
          elem.presentation = _M0MP27ZSY22215gdsii16TextPresentation10from__bits(_tmp$20);
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
        }
        case 18: {
          const _bind$31 = _M0FP27ZSY22215gdsii13expect__ascii(rec.payload, "SNAME");
          let _tmp$21;
          if (_bind$31.$tag === 1) {
            const _ok = _bind$31;
            _tmp$21 = _ok._0;
          } else {
            return _bind$31;
          }
          elem.sname = _tmp$21;
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
        }
        case 26: {
          const _bind$32 = _M0FP27ZSY22215gdsii16expect__bitarray(rec.payload, "STRANS");
          let _tmp$22;
          if (_bind$32.$tag === 1) {
            const _ok = _bind$32;
            _tmp$22 = _ok._0;
          } else {
            return _bind$32;
          }
          elem.strans = _M0MP27ZSY22215gdsii6Strans10from__bits(_tmp$22);
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
        }
        case 27: {
          const _bind$33 = _M0FP27ZSY22215gdsii21expect__single__real8(rec.payload, "MAG");
          let _tmp$23;
          if (_bind$33.$tag === 1) {
            const _ok = _bind$33;
            _tmp$23 = _ok._0;
          } else {
            return _bind$33;
          }
          elem.mag = new _M0DTPC16option6OptionGdE4Some(_tmp$23);
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
        }
        case 28: {
          const _bind$34 = _M0FP27ZSY22215gdsii21expect__single__real8(rec.payload, "ANGLE");
          let _tmp$24;
          if (_bind$34.$tag === 1) {
            const _ok = _bind$34;
            _tmp$24 = _ok._0;
          } else {
            return _bind$34;
          }
          elem.angle = new _M0DTPC16option6OptionGdE4Some(_tmp$24);
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
        }
        case 19: {
          const _bind$35 = rec.payload;
          if (_bind$35.$tag === 2) {
            const _Int2s = _bind$35;
            const _xs = _Int2s._0;
            if (_xs.len !== 2) {
              return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error49ZSY2221_2fgdsii_2eGdsError_2eInvalidPayloadLength(`COLROW requires 2 INT2 values, got ${_M0MPC13int3Int18to__string_2einner(_xs.len, 10)}`));
            }
            if (0 >= _xs.len) {
              $panic();
            }
            elem.cols = _xs.buf[0];
            if (1 >= _xs.len) {
              $panic();
            }
            elem.rows = _xs.buf[1];
            return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
          } else {
            return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error45ZSY2221_2fgdsii_2eGdsError_2eUnexpectedRecord("COLROW expects INT2 payload"));
          }
        }
        case 16: {
          const _bind$36 = rec.payload;
          if (_bind$36.$tag === 3) {
            const _Int4s = _bind$36;
            const _xs = _Int4s._0;
            if ((_xs.len % 2 | 0) !== 0) {
              return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error49ZSY2221_2fgdsii_2eGdsError_2eInvalidPayloadLength(`XY coordinate count must be even, got ${_M0MPC13int3Int18to__string_2einner(_xs.len, 10)}`));
            }
            let _tmp$25 = 0;
            while (true) {
              const i = _tmp$25;
              if (i < _xs.len) {
                const _tmp$26 = elem.points;
                if (i < 0 || i >= _xs.len) {
                  $panic();
                }
                const _tmp$27 = _xs.buf[i];
                const _bind$37 = i + 1 | 0;
                if (_bind$37 < 0 || _bind$37 >= _xs.len) {
                  $panic();
                }
                _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(_tmp$26, new _M0TP27ZSY22215gdsii5Point(_tmp$27, _xs.buf[_bind$37]));
                _tmp$25 = i + 2 | 0;
                continue;
              } else {
                return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
              }
            }
          } else {
            return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error45ZSY2221_2fgdsii_2eGdsError_2eUnexpectedRecord("XY expects INT4 payload"));
          }
        }
        case 25: {
          const _bind$37 = _M0FP27ZSY22215gdsii13expect__ascii(rec.payload, "STRING");
          let _tmp$25;
          if (_bind$37.$tag === 1) {
            const _ok = _bind$37;
            _tmp$25 = _ok._0;
          } else {
            return _bind$37;
          }
          elem.text = _tmp$25;
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
        }
        case 43: {
          const _bind$38 = _M0FP27ZSY22215gdsii20expect__single__int2(rec.payload, "PROPATTR");
          let _tmp$26;
          if (_bind$38.$tag === 1) {
            const _ok = _bind$38;
            _tmp$26 = _ok._0;
          } else {
            return _bind$38;
          }
          elem.pending_propattr = _tmp$26;
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
        }
        case 44: {
          const _bind$39 = _M0FP27ZSY22215gdsii13expect__ascii(rec.payload, "PROPVALUE");
          let val;
          if (_bind$39.$tag === 1) {
            const _ok = _bind$39;
            val = _ok._0;
          } else {
            return _bind$39;
          }
          const _bind$40 = elem.pending_propattr;
          if (_bind$40 === undefined) {
            return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error45ZSY2221_2fgdsii_2eGdsError_2eUnexpectedRecord("PROPVALUE without preceding PROPATTR"));
          } else {
            const _Some = _bind$40;
            const _attr = _Some;
            _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(elem.properties, new _M0TP27ZSY22215gdsii8Property(_attr, val));
            elem.pending_propattr = undefined;
            return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
          }
        }
        case 17: {
          const _bind$41 = _M0FP27ZSY22215gdsii17finalize__element(elem);
          let finalized;
          if (_bind$41.$tag === 1) {
            const _ok = _bind$41;
            finalized = _ok._0;
          } else {
            return _bind$41;
          }
          _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(self.cur_cell_elements, finalized);
          self.cur_elem = undefined;
          self.state = 4;
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
        }
        default: {
          return new _M0DTPC16result6ResultGuRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error45ZSY2221_2fgdsii_2eGdsError_2eUnexpectedRecord(`Unexpected record inside element: ${_M0FPC15debug10to__stringGRP27ZSY22215gdsii10RecordTypeE(rec.record_type)}`));
        }
      }
    }
  }
}
function _M0MP27ZSY22215gdsii14DecoderMachine6finish(self) {
  if (!self.seen_endlib) {
    return new _M0DTPC16result6ResultGRP27ZSY22215gdsii10GdsLibraryRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error50ZSY2221_2fgdsii_2eGdsError_2eMissingRequiredRecord(`GDSII stream ended before ENDLIB (state: ${_M0FPC15debug10to__stringGRP27ZSY22215gdsii11DecodeStateE(self.state)})`));
  }
  const _bind = self.libname;
  let name;
  if (_bind === undefined) {
    return new _M0DTPC16result6ResultGRP27ZSY22215gdsii10GdsLibraryRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error50ZSY2221_2fgdsii_2eGdsError_2eMissingRequiredRecord("Library missing LIBNAME"));
  } else {
    const _Some = _bind;
    name = _Some;
  }
  return new _M0DTPC16result6ResultGRP27ZSY22215gdsii10GdsLibraryRP27ZSY22215gdsii8GdsErrorE2Ok(new _M0TP27ZSY22215gdsii10GdsLibrary(self.version, name, self.mod_time, self.access_time, self.user_unit_per_dbu, self.meters_per_dbu, self.reflibs, self.fonts, self.attrtable, self.generations, self.cells));
}
function _M0FP27ZSY22215gdsii21decode__chunks__inner(chunks) {
  const scanner = _M0MP27ZSY22215gdsii13StreamScanner3new();
  const machine = _M0MP27ZSY22215gdsii14DecoderMachine3new();
  const _bind = chunks.len;
  const _bind$2 = chunks.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const chunk = _bind$2[_];
      _M0MP27ZSY22215gdsii13StreamScanner4feed(scanner, new _M0TPC15bytes9BytesView(chunk, 0, chunk.length));
      while (true) {
        const _bind$3 = _M0MP27ZSY22215gdsii13StreamScanner12next__record(scanner);
        let _bind$4;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _bind$4 = _ok._0;
        } else {
          return _bind$3;
        }
        if (_bind$4 === undefined) {
          break;
        } else {
          const _Some = _bind$4;
          const _rec = _Some;
          const _bind$5 = _M0MP27ZSY22215gdsii14DecoderMachine4step(machine, _rec);
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _ok._0;
          } else {
            return _bind$5;
          }
        }
        continue;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$3 = _M0MP27ZSY22215gdsii13StreamScanner6finish(scanner);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  return _M0MP27ZSY22215gdsii14DecoderMachine6finish(machine);
}
function _M0FP27ZSY22215gdsii13decode__bytes(data) {
  return _M0FP27ZSY22215gdsii21decode__chunks__inner(new _M0TPB5ArrayGzE([data], 1));
}
function _M0FP27ZSY22215gdsii11push__issue(issues, severity, code, record_index, byte_offset, cell_name, message) {
  _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(issues, new _M0TP27ZSY22215gdsii10AuditIssue(severity, code, record_index, byte_offset, cell_name, message));
}
function _M0FP27ZSY22215gdsii13build__report(issues, record_count, cell_count) {
  let err_n = 0;
  let warn_n = 0;
  const _bind = issues.len;
  const _bind$2 = issues.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const iss = _bind$2[_];
      const _bind$3 = iss.severity;
      if (_bind$3 === 0) {
        err_n = err_n + 1 | 0;
      } else {
        warn_n = warn_n + 1 | 0;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP27ZSY22215gdsii11AuditReport(issues, err_n, warn_n, record_count, cell_count);
}
function _M0FP27ZSY22215gdsii28check__point__grid__and__dup(issues, pts, grid_dbu, cell_name, record_index, byte_offset, elem_label) {
  if (grid_dbu > 1) {
    let off_grid = false;
    const _bind = pts.len;
    const _bind$2 = pts.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const p = _bind$2[_];
        if ((p.x % grid_dbu | 0) !== 0 || (p.y % grid_dbu | 0) !== 0) {
          off_grid = true;
          break;
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (off_grid) {
      _M0FP27ZSY22215gdsii11push__issue(issues, 1, "GDS-W102", record_index, byte_offset, cell_name, `${elem_label} contains off-grid coordinates relative to ${_M0MPC13int3Int18to__string_2einner(grid_dbu, 10)} DBU grid`);
    }
  }
  let has_dup = false;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if ((i + 1 | 0) < pts.len) {
      if (i < 0 || i >= pts.len) {
        $panic();
      }
      const _p = pts.buf[i];
      const _bind = i + 1 | 0;
      if (_bind < 0 || _bind >= pts.len) {
        $panic();
      }
      const _p$2 = pts.buf[_bind];
      if (_p.x === _p$2.x && _p.y === _p$2.y) {
        has_dup = true;
        break;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (has_dup) {
    _M0FP27ZSY22215gdsii11push__issue(issues, 1, "GDS-W101", record_index, byte_offset, cell_name, `${elem_label} contains duplicate consecutive vertices`);
  }
  let non_manhattan = false;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if ((i + 1 | 0) < pts.len) {
      const _bind = i + 1 | 0;
      if (_bind < 0 || _bind >= pts.len) {
        $panic();
      }
      const _tmp$3 = pts.buf[_bind].x;
      if (i < 0 || i >= pts.len) {
        $panic();
      }
      const dx = _tmp$3 - pts.buf[i].x | 0;
      const _bind$2 = i + 1 | 0;
      if (_bind$2 < 0 || _bind$2 >= pts.len) {
        $panic();
      }
      const _tmp$4 = pts.buf[_bind$2].y;
      if (i < 0 || i >= pts.len) {
        $panic();
      }
      const dy = _tmp$4 - pts.buf[i].y | 0;
      if (dx !== 0 && dy !== 0) {
        non_manhattan = true;
        break;
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (non_manhattan) {
    _M0FP27ZSY22215gdsii11push__issue(issues, 1, "GDS-W103", record_index, byte_offset, cell_name, `${elem_label} contains non-Manhattan diagonal segment(s)`);
    return;
  } else {
    return;
  }
}
function _M0FP27ZSY22215gdsii19check__layer__range(issues, layer, dtype, cell_name, record_index, byte_offset) {
  if (layer < 0 || (layer > 255 || (dtype < 0 || dtype > 255))) {
    _M0FP27ZSY22215gdsii11push__issue(issues, 1, "GDS-W106", record_index, byte_offset, cell_name, `Layer/datatype (${_M0MPC13int3Int18to__string_2einner(layer, 10)}, ${_M0MPC13int3Int18to__string_2einner(dtype, 10)}) outside classic Calma 0..255 range`);
    return;
  } else {
    return;
  }
}
function _M0FP27ZSY22215gdsii24audit__element__geometry(issues, elem, cell_name, record_index, byte_offset, grid_dbu) {
  switch (elem.$tag) {
    case 0: {
      const _Boundary = elem;
      const _b = _Boundary._0;
      _M0FP27ZSY22215gdsii19check__layer__range(issues, _b.layer, _b.datatype, cell_name, record_index, byte_offset);
      if (_b.points.len < 4) {
        _M0FP27ZSY22215gdsii11push__issue(issues, 0, "GDS-E102", record_index, byte_offset, cell_name, `BOUNDARY has fewer than 4 vertices (${_M0MPC13int3Int18to__string_2einner(_b.points.len, 10)})`);
      }
      let _tmp;
      const _p = _b.points;
      if (!(_p.len === 0)) {
        const _bind = _b.points;
        if (0 >= _bind.len) {
          $panic();
        }
        const _tmp$2 = _bind.buf[0];
        const _bind$2 = _b.points;
        const _bind$3 = _b.points.len - 1 | 0;
        if (_bind$3 < 0 || _bind$3 >= _bind$2.len) {
          $panic();
        }
        _tmp = _M0IP016_24default__implPB2Eq10not__equalGRP27ZSY22215gdsii5PointE(_tmp$2, _bind$2.buf[_bind$3]);
      } else {
        _tmp = false;
      }
      if (_tmp) {
        _M0FP27ZSY22215gdsii11push__issue(issues, 0, "GDS-E101", record_index, byte_offset, cell_name, "BOUNDARY polygon is not closed (first vertex != last vertex)");
      }
      const pts_f = _M0MPC15array5Array13Array_2einnerGRP27ZSY22215gdsii16LayerDensityStatE(_b.points.len);
      const _bind = _b.points;
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$2) {
          const p = _bind$3[_];
          _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(pts_f, _M0MP27ZSY22215gdsii6PointF3new(p.x + 0, p.y + 0));
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (_b.points.len >= 3 && _M0FP27ZSY22215gdsii13polygon__area(pts_f) <= 1e-012) {
        _M0FP27ZSY22215gdsii11push__issue(issues, 0, "GDS-E103", record_index, byte_offset, cell_name, "BOUNDARY polygon is degenerate with zero area");
      }
      _M0FP27ZSY22215gdsii28check__point__grid__and__dup(issues, _b.points, grid_dbu, cell_name, record_index, byte_offset, "BOUNDARY");
      return;
    }
    case 1: {
      const _Path = elem;
      const _p$2 = _Path._0;
      _M0FP27ZSY22215gdsii19check__layer__range(issues, _p$2.layer, _p$2.datatype, cell_name, record_index, byte_offset);
      if (_p$2.points.len < 2) {
        _M0FP27ZSY22215gdsii11push__issue(issues, 0, "GDS-E107", record_index, byte_offset, cell_name, "PATH requires at least 2 centerline points");
      }
      if (_p$2.width < 0) {
        _M0FP27ZSY22215gdsii11push__issue(issues, 1, "GDS-W104", record_index, byte_offset, cell_name, `PATH has negative width (${_M0MPC13int3Int18to__string_2einner(_p$2.width, 10)}), indicating fixed unscaled width`);
      } else {
        if (_p$2.width === 0) {
          _M0FP27ZSY22215gdsii11push__issue(issues, 1, "GDS-W104", record_index, byte_offset, cell_name, "PATH has zero width");
        }
      }
      _M0FP27ZSY22215gdsii28check__point__grid__and__dup(issues, _p$2.points, grid_dbu, cell_name, record_index, byte_offset, "PATH");
      return;
    }
    case 2: {
      const _Sref = elem;
      const _s = _Sref._0;
      const _bind$4 = _s.mag;
      if (_bind$4.$tag === 1) {
        const _Some = _bind$4;
        const _m = _Some._0;
        if (!(_m >= _M0FPB18double__min__value && _m <= _M0FPB18double__max__value) || _m <= 0) {
          _M0FP27ZSY22215gdsii11push__issue(issues, 0, "GDS-E107", record_index, byte_offset, cell_name, "SREF has non-positive or non-finite MAG");
        }
      }
      _M0FP27ZSY22215gdsii28check__point__grid__and__dup(issues, new _M0TPB5ArrayGRP27ZSY22215gdsii5PointE([_s.origin], 1), grid_dbu, cell_name, record_index, byte_offset, "SREF");
      return;
    }
    case 3: {
      const _Aref = elem;
      const _a = _Aref._0;
      if (_a.cols <= 0 || _a.rows <= 0) {
        _M0FP27ZSY22215gdsii11push__issue(issues, 0, "GDS-E104", record_index, byte_offset, cell_name, `AREF COLROW must be positive, got (${_M0MPC13int3Int18to__string_2einner(_a.cols, 10)}, ${_M0MPC13int3Int18to__string_2einner(_a.rows, 10)})`);
      }
      const _bind$5 = _a.mag;
      if (_bind$5.$tag === 1) {
        const _Some = _bind$5;
        const _m = _Some._0;
        if (!(_m >= _M0FPB18double__min__value && _m <= _M0FPB18double__max__value) || _m <= 0) {
          _M0FP27ZSY22215gdsii11push__issue(issues, 0, "GDS-E107", record_index, byte_offset, cell_name, "AREF has non-positive or non-finite MAG");
        }
      }
      if (grid_dbu > 1) {
        let pts_buf = [_a.origin, _a.col_end, _a.row_end];
        let pts_len = 3;
        const _bind$6 = pts_len;
        const _bind$7 = pts_buf;
        let _tmp$3 = 0;
        while (true) {
          const _ = _tmp$3;
          if (_ < _bind$6) {
            const p = _bind$7[_];
            if ((p.x % grid_dbu | 0) !== 0 || (p.y % grid_dbu | 0) !== 0) {
              _M0FP27ZSY22215gdsii11push__issue(issues, 1, "GDS-W102", record_index, byte_offset, cell_name, "AREF anchor coordinates are off-grid");
              return;
            }
            _tmp$3 = _ + 1 | 0;
            continue;
          } else {
            return;
          }
        }
      } else {
        return;
      }
    }
    case 4: {
      const _Text = elem;
      const _t = _Text._0;
      _M0FP27ZSY22215gdsii19check__layer__range(issues, _t.layer, _t.texttype, cell_name, record_index, byte_offset);
      const _bind$6 = _t.mag;
      if (_bind$6.$tag === 1) {
        const _Some = _bind$6;
        const _m = _Some._0;
        if (!(_m >= _M0FPB18double__min__value && _m <= _M0FPB18double__max__value) || _m <= 0) {
          _M0FP27ZSY22215gdsii11push__issue(issues, 0, "GDS-E107", record_index, byte_offset, cell_name, "TEXT has non-positive or non-finite MAG");
          return;
        } else {
          return;
        }
      } else {
        return;
      }
    }
    case 5: {
      const _Box = elem;
      const _bx = _Box._0;
      _M0FP27ZSY22215gdsii19check__layer__range(issues, _bx.layer, _bx.boxtype, cell_name, record_index, byte_offset);
      if (_bx.points.len !== 5) {
        _M0FP27ZSY22215gdsii11push__issue(issues, 0, "GDS-E102", record_index, byte_offset, cell_name, `BOX requires 5 vertices, got ${_M0MPC13int3Int18to__string_2einner(_bx.points.len, 10)}`);
      }
      let _tmp$3;
      const _p$3 = _bx.points;
      if (!(_p$3.len === 0)) {
        const _bind$7 = _bx.points;
        if (0 >= _bind$7.len) {
          $panic();
        }
        const _tmp$4 = _bind$7.buf[0];
        const _bind$8 = _bx.points;
        const _bind$9 = _bx.points.len - 1 | 0;
        if (_bind$9 < 0 || _bind$9 >= _bind$8.len) {
          $panic();
        }
        _tmp$3 = _M0IP016_24default__implPB2Eq10not__equalGRP27ZSY22215gdsii5PointE(_tmp$4, _bind$8.buf[_bind$9]);
      } else {
        _tmp$3 = false;
      }
      if (_tmp$3) {
        _M0FP27ZSY22215gdsii11push__issue(issues, 0, "GDS-E101", record_index, byte_offset, cell_name, "BOX is not closed");
        return;
      } else {
        return;
      }
    }
    default: {
      const _Node = elem;
      const _nd = _Node._0;
      _M0FP27ZSY22215gdsii19check__layer__range(issues, _nd.layer, _nd.nodetype, cell_name, record_index, byte_offset);
      return;
    }
  }
}
function _M0FP27ZSY22215gdsii37audit__library__hierarchy__and__cells(issues, lib, grid_dbu, check_elements) {
  let _tmp;
  const _p = lib.user_unit_per_dbu;
  if (!(_p >= _M0FPB18double__min__value && _p <= _M0FPB18double__max__value)) {
    _tmp = true;
  } else {
    let _tmp$2;
    if (lib.user_unit_per_dbu <= 0) {
      _tmp$2 = true;
    } else {
      let _tmp$3;
      const _p$2 = lib.meters_per_dbu;
      if (!(_p$2 >= _M0FPB18double__min__value && _p$2 <= _M0FPB18double__max__value)) {
        _tmp$3 = true;
      } else {
        _tmp$3 = lib.meters_per_dbu <= 0;
      }
      _tmp$2 = _tmp$3;
    }
    _tmp = _tmp$2;
  }
  if (_tmp) {
    _M0FP27ZSY22215gdsii11push__issue(issues, 0, "GDS-E107", -1, 0, "", "Library UNITS must be finite and strictly positive");
  }
  const _bind = [];
  const seen_cells = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind, 0, 0), undefined);
  const _bind$2 = lib.cells;
  const _bind$3 = _bind$2.len;
  const _bind$4 = _bind$2.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const cell = _bind$4[_];
      if (_M0MPB3Map8containsGsbE(seen_cells, cell.name)) {
        _M0FP27ZSY22215gdsii11push__issue(issues, 1, "GDS-W105", -1, 0, cell.name, `Duplicate cell definition: ${cell.name}`);
      } else {
        _M0MPB3Map3setGsbE(seen_cells, cell.name, true);
      }
      const _p$2 = cell.elements;
      if (_p$2.len === 0) {
        _M0FP27ZSY22215gdsii11push__issue(issues, 1, "GDS-W105", -1, 0, cell.name, `Cell ${cell.name} contains no elements`);
      }
      if (check_elements) {
        const _bind$5 = cell.elements;
        const _bind$6 = _bind$5.len;
        const _bind$7 = _bind$5.buf;
        let _tmp$3 = 0;
        while (true) {
          const _$2 = _tmp$3;
          if (_$2 < _bind$6) {
            const elem = _bind$7[_$2];
            _M0FP27ZSY22215gdsii24audit__element__geometry(issues, elem, cell.name, -1, 0, grid_dbu);
            _tmp$3 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const dag = _M0FP27ZSY22215gdsii16build__cell__dag(lib);
  const _bind$5 = dag.dangling_refs;
  const _bind$6 = _bind$5.len;
  const _bind$7 = _bind$5.buf;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind$6) {
      const pair = _bind$7[_];
      _M0FP27ZSY22215gdsii11push__issue(issues, 0, "GDS-E106", -1, 0, pair._0, `Dangling reference from cell ${pair._0} to undefined cell ${pair._1}`);
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$8 = dag.cycles;
  const _bind$9 = _bind$8.len;
  const _bind$10 = _bind$8.buf;
  let _tmp$4 = 0;
  while (true) {
    const _ = _tmp$4;
    if (_ < _bind$9) {
      const cyc = _bind$10[_];
      let chain = "";
      const _bind$11 = cyc.len;
      const _bind$12 = cyc.buf;
      let _tmp$5 = 0;
      while (true) {
        const i = _tmp$5;
        if (i < _bind$11) {
          const name = _bind$12[i];
          if (i > 0) {
            chain = `${chain} -> `;
          }
          chain = `${chain}${name}`;
          _tmp$5 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      let head;
      if (cyc.len === 0) {
        head = "";
      } else {
        if (0 >= cyc.len) {
          $panic();
        }
        head = cyc.buf[0];
      }
      _M0FP27ZSY22215gdsii11push__issue(issues, 0, "GDS-E105", -1, 0, head, `Cyclic cell reference detected: ${chain}`);
      _tmp$4 = _ + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP27ZSY22215gdsii20audit__bytes_2einner(data, grid_dbu) {
  const issues = new _M0TPB5ArrayGRP27ZSY22215gdsii10AuditIssueE([], 0);
  const n = data.length;
  if (n === 0) {
    _M0FP27ZSY22215gdsii11push__issue(issues, 0, "GDS-E001", 0, 0, "", "Empty GDSII stream (0 bytes)");
    return _M0FP27ZSY22215gdsii13build__report(issues, 0, 0);
  }
  let pos = 0;
  let rec_idx = 0;
  let seen_header = false;
  let seen_bgnlib = false;
  let seen_libname = false;
  let seen_units = false;
  let seen_endlib = false;
  let in_cell = false;
  let cur_cell_name = undefined;
  let cur_cell_ctime = _M0MP27ZSY22215gdsii9Timestamp7defaultN6recordS4694;
  let cur_cell_mtime = _M0MP27ZSY22215gdsii9Timestamp7defaultN6recordS4694;
  let cur_elems = new _M0TPB5ArrayGRP27ZSY22215gdsii10GdsElementE([], 0);
  let cur_elem = undefined;
  let cur_elem_rec_idx = 0;
  let cur_elem_offset = 0;
  let version = 600;
  let lib_mod = _M0MP27ZSY22215gdsii9Timestamp7defaultN6recordS4694;
  let lib_acc = _M0MP27ZSY22215gdsii9Timestamp7defaultN6recordS4694;
  let lib_name = "<unnamed>";
  let u_unit = 0.001;
  let m_unit = 1e-009;
  const cells = new _M0TPB5ArrayGRP27ZSY22215gdsii7GdsCellE([], 0);
  while (true) {
    if (pos < n) {
      const rem = n - pos | 0;
      if (seen_endlib) {
        let all_zero = true;
        let _tmp = pos;
        while (true) {
          const i = _tmp;
          if (i < n) {
            if ((i >>> 0 < data.length ? data[i] : $oob()) !== 0) {
              all_zero = false;
              break;
            }
            _tmp = i + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        if (all_zero) {
          break;
        }
        if (rem < 2) {
          _M0FP27ZSY22215gdsii11push__issue(issues, 1, "GDS-W001", rec_idx, pos, "", "Trailing non-zero padding byte after ENDLIB");
          break;
        }
      }
      if (rem < 4) {
        _M0FP27ZSY22215gdsii11push__issue(issues, 0, "GDS-E001", rec_idx, pos, _M0MPC16option6Option10unwrap__orGRPB5ArrayGRP27ZSY22215gdsii11FlatPolygonEE(cur_cell_name, ""), `Truncated 4-byte record header at EOF (${_M0MPC13int3Int18to__string_2einner(rem, 10)} bytes remaining)`);
        break;
      }
      const _tmp = pos;
      const _tmp$2 = (_tmp >>> 0 < data.length ? data[_tmp] : $oob()) << 8;
      const _tmp$3 = pos + 1 | 0;
      const rec_len = _tmp$2 | (_tmp$3 >>> 0 < data.length ? data[_tmp$3] : $oob());
      if (rec_len === 0 && seen_endlib) {
        pos = pos + 2 | 0;
        continue;
      }
      if (rec_len < 4 || (rec_len % 2 | 0) !== 0) {
        _M0FP27ZSY22215gdsii11push__issue(issues, 0, "GDS-E001", rec_idx, pos, _M0MPC16option6Option10unwrap__orGRPB5ArrayGRP27ZSY22215gdsii11FlatPolygonEE(cur_cell_name, ""), `Invalid GDSII record length ${_M0MPC13int3Int18to__string_2einner(rec_len, 10)}`);
        break;
      }
      if (rem < rec_len) {
        _M0FP27ZSY22215gdsii11push__issue(issues, 0, "GDS-E002", rec_idx, pos, _M0MPC16option6Option10unwrap__orGRPB5ArrayGRP27ZSY22215gdsii11FlatPolygonEE(cur_cell_name, ""), `Truncated record payload: declared ${_M0MPC13int3Int18to__string_2einner(rec_len, 10)} bytes, only ${_M0MPC13int3Int18to__string_2einner(rem, 10)} remaining`);
        break;
      }
      const _tmp$4 = pos + 2 | 0;
      const rec_type = _M0MP27ZSY22215gdsii10RecordType10from__code(_tmp$4 >>> 0 < data.length ? data[_tmp$4] : $oob());
      const _tmp$5 = pos + 3 | 0;
      const dt_code = _tmp$5 >>> 0 < data.length ? data[_tmp$5] : $oob();
      const data_type = _M0MP27ZSY22215gdsii8DataType10from__code(dt_code);
      const _bind = pos + 4 | 0;
      const _bind$2 = pos + rec_len | 0;
      const _bind$3 = data.length;
      const _bind$4 = _bind < 0 ? 0 : _bind > _bind$3 ? _bind$3 : _bind;
      const _bind$5 = _bind$2 < 0 ? 0 : _bind$2 > _bind$3 ? _bind$3 : _bind$2;
      const body = new _M0TPC15bytes9BytesView(data, _bind$4, _bind$5 > _bind$4 ? _bind$5 : _bind$4);
      let payload_res;
      let _try_err;
      _L: {
        _L$2: {
          const _bind$6 = _M0FP27ZSY22215gdsii15decode__payload(data_type, body);
          let _tmp$6;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$6 = _ok._0;
          } else {
            const _err = _bind$6;
            _try_err = _err._0;
            break _L$2;
          }
          payload_res = new _M0DTPB6ResultGRP27ZSY22215gdsii13RecordPayloadRP27ZSY22215gdsii8GdsErrorE2Ok(_tmp$6);
          break _L;
        }
        payload_res = new _M0DTPB6ResultGRP27ZSY22215gdsii13RecordPayloadRP27ZSY22215gdsii8GdsErrorE3Err(_try_err);
      }
      const offset = pos;
      pos = pos + rec_len | 0;
      const idx = rec_idx;
      rec_idx = rec_idx + 1 | 0;
      if (payload_res.$tag === 0) {
        const _Err = payload_res;
        const _err = _Err._0;
        _M0FP27ZSY22215gdsii11push__issue(issues, 0, "GDS-E003", idx, offset, _M0MPC16option6Option10unwrap__orGRPB5ArrayGRP27ZSY22215gdsii11FlatPolygonEE(cur_cell_name, ""), `Record payload error: ${_M0MP27ZSY22215gdsii8GdsError10to__string(_err)}`);
        continue;
      } else {
        const _Ok = payload_res;
        const _payload = _Ok._0;
        if (seen_endlib) {
          _M0FP27ZSY22215gdsii11push__issue(issues, 0, "GDS-E005", idx, offset, "", `Record appears after ENDLIB: ${_M0FPC15debug10to__stringGRP27ZSY22215gdsii10RecordTypeE(rec_type)}`);
          continue;
        }
        if (!seen_header) {
          if (_M0IP27ZSY22215gdsii10RecordTypePB2Eq5equal(rec_type, _M0DTP27ZSY22215gdsii10RecordType6Header__)) {
            seen_header = true;
            if (_payload.$tag === 2) {
              const _Int2s = _payload;
              const _xs = _Int2s._0;
              if (_xs.len === 1) {
                if (0 >= _xs.len) {
                  $panic();
                }
                version = _xs.buf[0];
              } else {
                _M0FP27ZSY22215gdsii11push__issue(issues, 0, "GDS-E003", idx, offset, "", "HEADER must have 1 INT2 version word");
              }
            } else {
              _M0FP27ZSY22215gdsii11push__issue(issues, 0, "GDS-E003", idx, offset, "", "HEADER must use INT2 payload");
            }
          } else {
            _M0FP27ZSY22215gdsii11push__issue(issues, 0, "GDS-E004", idx, offset, "", `First record must be HEADER, found ${_M0FPC15debug10to__stringGRP27ZSY22215gdsii10RecordTypeE(rec_type)}`);
            seen_header = true;
          }
          continue;
        }
        if (!seen_bgnlib && _M0IP016_24default__implPB2Eq10not__equalGRP27ZSY22215gdsii10RecordTypeE(rec_type, _M0DTP27ZSY22215gdsii10RecordType6BgnLib__)) {
          _M0FP27ZSY22215gdsii11push__issue(issues, 0, "GDS-E004", idx, offset, "", `Expected BGNLIB after HEADER, found ${_M0FPC15debug10to__stringGRP27ZSY22215gdsii10RecordTypeE(rec_type)}`);
          seen_bgnlib = true;
        }
        _L$2: {
          _L$3: {
            switch (rec_type.$tag) {
              case 1: {
                seen_bgnlib = true;
                let ts_res;
                let _try_err$2;
                _L$4: {
                  _L$5: {
                    const _bind$6 = _M0FP27ZSY22215gdsii22parse__two__timestamps(_payload, "BGNLIB");
                    let _tmp$6;
                    if (_bind$6.$tag === 1) {
                      const _ok = _bind$6;
                      _tmp$6 = _ok._0;
                    } else {
                      const _err = _bind$6;
                      _try_err$2 = _err._0;
                      break _L$5;
                    }
                    ts_res = new _M0DTPB6ResultGURP27ZSY22215gdsii9TimestampRP27ZSY22215gdsii9TimestampERP27ZSY22215gdsii8GdsErrorE2Ok(_tmp$6);
                    break _L$4;
                  }
                  ts_res = new _M0DTPB6ResultGURP27ZSY22215gdsii9TimestampRP27ZSY22215gdsii9TimestampERP27ZSY22215gdsii8GdsErrorE3Err(_try_err$2);
                }
                if (ts_res.$tag === 1) {
                  const _Ok$2 = ts_res;
                  const _x = _Ok$2._0;
                  const _m = _x._0;
                  const _a = _x._1;
                  lib_mod = _m;
                  lib_acc = _a;
                } else {
                  const _Err = ts_res;
                  const _e = _Err._0;
                  _M0FP27ZSY22215gdsii11push__issue(issues, 0, "GDS-E003", idx, offset, "", _M0MP27ZSY22215gdsii8GdsError10to__string(_e));
                }
                break;
              }
              case 2: {
                if (_payload.$tag === 5) {
                  const _Ascii = _payload;
                  const _s = _Ascii._0;
                  lib_name = _s;
                  seen_libname = true;
                } else {
                  _M0FP27ZSY22215gdsii11push__issue(issues, 0, "GDS-E003", idx, offset, "", "LIBNAME expects ASCII payload");
                }
                break;
              }
              case 3: {
                seen_units = true;
                if (_payload.$tag === 4) {
                  const _Real8s = _payload;
                  const _xs = _Real8s._0;
                  if (_xs.len === 2) {
                    if (0 >= _xs.len) {
                      $panic();
                    }
                    u_unit = _xs.buf[0];
                    if (1 >= _xs.len) {
                      $panic();
                    }
                    m_unit = _xs.buf[1];
                  } else {
                    _M0FP27ZSY22215gdsii11push__issue(issues, 0, "GDS-E003", idx, offset, "", "UNITS requires 2 REAL8 values");
                  }
                } else {
                  _M0FP27ZSY22215gdsii11push__issue(issues, 0, "GDS-E003", idx, offset, "", "UNITS expects REAL8 payload");
                }
                break;
              }
              case 5: {
                if (!seen_units) {
                  _M0FP27ZSY22215gdsii11push__issue(issues, 0, "GDS-E005", idx, offset, "", "BGNSTR appeared before UNITS");
                }
                if (in_cell) {
                  _M0FP27ZSY22215gdsii11push__issue(issues, 0, "GDS-E004", idx, offset, _M0MPC16option6Option10unwrap__orGRPB5ArrayGRP27ZSY22215gdsii11FlatPolygonEE(cur_cell_name, ""), "Nested BGNSTR before ENDSTR");
                }
                in_cell = true;
                cur_cell_name = undefined;
                cur_elems = new _M0TPB5ArrayGRP27ZSY22215gdsii10GdsElementE([], 0);
                cur_elem = undefined;
                let ts_res$2;
                let _try_err$3;
                _L$5: {
                  _L$6: {
                    const _bind$6 = _M0FP27ZSY22215gdsii22parse__two__timestamps(_payload, "BGNSTR");
                    let _tmp$6;
                    if (_bind$6.$tag === 1) {
                      const _ok = _bind$6;
                      _tmp$6 = _ok._0;
                    } else {
                      const _err = _bind$6;
                      _try_err$3 = _err._0;
                      break _L$6;
                    }
                    ts_res$2 = new _M0DTPB6ResultGURP27ZSY22215gdsii9TimestampRP27ZSY22215gdsii9TimestampERP27ZSY22215gdsii8GdsErrorE2Ok(_tmp$6);
                    break _L$5;
                  }
                  ts_res$2 = new _M0DTPB6ResultGURP27ZSY22215gdsii9TimestampRP27ZSY22215gdsii9TimestampERP27ZSY22215gdsii8GdsErrorE3Err(_try_err$3);
                }
                if (ts_res$2.$tag === 1) {
                  const _Ok$2 = ts_res$2;
                  const _x = _Ok$2._0;
                  const _ct = _x._0;
                  const _mt = _x._1;
                  cur_cell_ctime = _ct;
                  cur_cell_mtime = _mt;
                } else {
                  const _Err = ts_res$2;
                  const _e = _Err._0;
                  _M0FP27ZSY22215gdsii11push__issue(issues, 0, "GDS-E003", idx, offset, "", _M0MP27ZSY22215gdsii8GdsError10to__string(_e));
                }
                break;
              }
              case 6: {
                if (!in_cell) {
                  _M0FP27ZSY22215gdsii11push__issue(issues, 0, "GDS-E005", idx, offset, "", "STRNAME outside structure");
                } else {
                  if (_payload.$tag === 5) {
                    const _Ascii = _payload;
                    const _s = _Ascii._0;
                    cur_cell_name = _s;
                  } else {
                    _M0FP27ZSY22215gdsii11push__issue(issues, 0, "GDS-E003", idx, offset, "", "STRNAME expects ASCII payload");
                  }
                }
                break;
              }
              case 7: {
                const _bind$6 = cur_elem;
                if (_bind$6 === undefined) {
                } else {
                  _M0FP27ZSY22215gdsii11push__issue(issues, 0, "GDS-E004", idx, offset, _M0MPC16option6Option10unwrap__orGRPB5ArrayGRP27ZSY22215gdsii11FlatPolygonEE(cur_cell_name, ""), "ENDSTR encountered before ENDEL");
                  cur_elem = undefined;
                }
                if (!in_cell) {
                  _M0FP27ZSY22215gdsii11push__issue(issues, 0, "GDS-E005", idx, offset, "", "ENDSTR outside structure");
                } else {
                  const _bind$7 = cur_cell_name;
                  let cname;
                  if (_bind$7 === undefined) {
                    _M0FP27ZSY22215gdsii11push__issue(issues, 0, "GDS-E004", idx, offset, "", "Structure closed without STRNAME");
                    cname = "<unnamed>";
                  } else {
                    const _Some = _bind$7;
                    cname = _Some;
                  }
                  _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(cells, new _M0TP27ZSY22215gdsii7GdsCell(cname, cur_cell_ctime, cur_cell_mtime, cur_elems));
                  in_cell = false;
                  cur_cell_name = undefined;
                  cur_elems = new _M0TPB5ArrayGRP27ZSY22215gdsii10GdsElementE([], 0);
                }
                break;
              }
              case 4: {
                const _bind$7 = cur_elem;
                if (_bind$7 === undefined) {
                } else {
                  _M0FP27ZSY22215gdsii11push__issue(issues, 0, "GDS-E004", idx, offset, _M0MPC16option6Option10unwrap__orGRPB5ArrayGRP27ZSY22215gdsii11FlatPolygonEE(cur_cell_name, ""), "ENDLIB encountered before ENDEL");
                  cur_elem = undefined;
                }
                if (in_cell) {
                  _M0FP27ZSY22215gdsii11push__issue(issues, 0, "GDS-E004", idx, offset, _M0MPC16option6Option10unwrap__orGRPB5ArrayGRP27ZSY22215gdsii11FlatPolygonEE(cur_cell_name, ""), "ENDLIB encountered before ENDSTR");
                  in_cell = false;
                }
                seen_endlib = true;
                break;
              }
              case 8: {
                break _L$3;
              }
              case 9: {
                break _L$3;
              }
              case 10: {
                break _L$3;
              }
              case 11: {
                break _L$3;
              }
              case 12: {
                break _L$3;
              }
              case 45: {
                break _L$3;
              }
              case 21: {
                break _L$3;
              }
              case 17: {
                const _bind$8 = cur_elem;
                if (_bind$8 === undefined) {
                  _M0FP27ZSY22215gdsii11push__issue(issues, 0, "GDS-E005", idx, offset, _M0MPC16option6Option10unwrap__orGRPB5ArrayGRP27ZSY22215gdsii11FlatPolygonEE(cur_cell_name, ""), "ENDEL without active element");
                } else {
                  const _Some = _bind$8;
                  const _pe = _Some;
                  let fin_res;
                  let _try_err$4;
                  _L$6: {
                    _L$7: {
                      const _bind$9 = _M0FP27ZSY22215gdsii17finalize__element(_pe);
                      let _tmp$6;
                      if (_bind$9.$tag === 1) {
                        const _ok = _bind$9;
                        _tmp$6 = _ok._0;
                      } else {
                        const _err = _bind$9;
                        _try_err$4 = _err._0;
                        break _L$7;
                      }
                      fin_res = new _M0DTPB6ResultGRP27ZSY22215gdsii10GdsElementRP27ZSY22215gdsii8GdsErrorE2Ok(_tmp$6);
                      break _L$6;
                    }
                    fin_res = new _M0DTPB6ResultGRP27ZSY22215gdsii10GdsElementRP27ZSY22215gdsii8GdsErrorE3Err(_try_err$4);
                  }
                  if (fin_res.$tag === 1) {
                    const _Ok$2 = fin_res;
                    const _el = _Ok$2._0;
                    _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(cur_elems, _el);
                    _M0FP27ZSY22215gdsii24audit__element__geometry(issues, _el, _M0MPC16option6Option10unwrap__orGRPB5ArrayGRP27ZSY22215gdsii11FlatPolygonEE(cur_cell_name, ""), cur_elem_rec_idx, cur_elem_offset, grid_dbu);
                  } else {
                    const _Err = fin_res;
                    const _e = _Err._0;
                    _M0FP27ZSY22215gdsii11push__issue(issues, 0, "GDS-E006", cur_elem_rec_idx, cur_elem_offset, _M0MPC16option6Option10unwrap__orGRPB5ArrayGRP27ZSY22215gdsii11FlatPolygonEE(cur_cell_name, ""), _M0MP27ZSY22215gdsii8GdsError10to__string(_e));
                  }
                  cur_elem = undefined;
                }
                break;
              }
              default: {
                const _bind$9 = cur_elem;
                if (_bind$9 === undefined) {
                } else {
                  const _Some = _bind$9;
                  const _pe = _Some;
                  let step_res;
                  let _try_err$4;
                  _L$6: {
                    _L$7: {
                      _L$8: {
                        _L$9: {
                          switch (rec_type.$tag) {
                            case 38: {
                              const _bind$10 = _M0FP27ZSY22215gdsii16expect__bitarray(_payload, "ELFLAGS");
                              let _tmp$6;
                              if (_bind$10.$tag === 1) {
                                const _ok = _bind$10;
                                _tmp$6 = _ok._0;
                              } else {
                                const _err = _bind$10;
                                _try_err$4 = _err._0;
                                break _L$7;
                              }
                              _pe.elflags = _tmp$6;
                              break;
                            }
                            case 47: {
                              const _bind$11 = _M0FP27ZSY22215gdsii20expect__single__int4(_payload, "PLEX");
                              let _tmp$7;
                              if (_bind$11.$tag === 1) {
                                const _ok = _bind$11;
                                _tmp$7 = _ok._0;
                              } else {
                                const _err = _bind$11;
                                _try_err$4 = _err._0;
                                break _L$7;
                              }
                              _pe.plex = _tmp$7;
                              break;
                            }
                            case 13: {
                              const _bind$12 = _M0FP27ZSY22215gdsii20expect__single__int2(_payload, "LAYER");
                              let _tmp$8;
                              if (_bind$12.$tag === 1) {
                                const _ok = _bind$12;
                                _tmp$8 = _ok._0;
                              } else {
                                const _err = _bind$12;
                                _try_err$4 = _err._0;
                                break _L$7;
                              }
                              _pe.layer = _tmp$8;
                              break;
                            }
                            case 14: {
                              break _L$9;
                            }
                            case 22: {
                              break _L$9;
                            }
                            case 46: {
                              break _L$9;
                            }
                            case 42: {
                              break _L$9;
                            }
                            case 33: {
                              const _bind$13 = _M0FP27ZSY22215gdsii20expect__single__int2(_payload, "PATHTYPE");
                              let _tmp$9;
                              if (_bind$13.$tag === 1) {
                                const _ok = _bind$13;
                                _tmp$9 = _ok._0;
                              } else {
                                const _err = _bind$13;
                                _try_err$4 = _err._0;
                                break _L$7;
                              }
                              _pe.path_type = _tmp$9;
                              break;
                            }
                            case 15: {
                              const _bind$14 = _M0FP27ZSY22215gdsii20expect__single__int4(_payload, "WIDTH");
                              let _tmp$10;
                              if (_bind$14.$tag === 1) {
                                const _ok = _bind$14;
                                _tmp$10 = _ok._0;
                              } else {
                                const _err = _bind$14;
                                _try_err$4 = _err._0;
                                break _L$7;
                              }
                              _pe.width = _tmp$10;
                              break;
                            }
                            case 48: {
                              const _bind$15 = _M0FP27ZSY22215gdsii20expect__single__int4(_payload, "BGNEXTN");
                              let _tmp$11;
                              if (_bind$15.$tag === 1) {
                                const _ok = _bind$15;
                                _tmp$11 = _ok._0;
                              } else {
                                const _err = _bind$15;
                                _try_err$4 = _err._0;
                                break _L$7;
                              }
                              _pe.bgn_extn = _tmp$11;
                              break;
                            }
                            case 49: {
                              const _bind$16 = _M0FP27ZSY22215gdsii20expect__single__int4(_payload, "ENDEXTN");
                              let _tmp$12;
                              if (_bind$16.$tag === 1) {
                                const _ok = _bind$16;
                                _tmp$12 = _ok._0;
                              } else {
                                const _err = _bind$16;
                                _try_err$4 = _err._0;
                                break _L$7;
                              }
                              _pe.end_extn = _tmp$12;
                              break;
                            }
                            case 23: {
                              const _bind$17 = _M0FP27ZSY22215gdsii16expect__bitarray(_payload, "PRESENTATION");
                              let _tmp$13;
                              if (_bind$17.$tag === 1) {
                                const _ok = _bind$17;
                                _tmp$13 = _ok._0;
                              } else {
                                const _err = _bind$17;
                                _try_err$4 = _err._0;
                                break _L$7;
                              }
                              _pe.presentation = _M0MP27ZSY22215gdsii16TextPresentation10from__bits(_tmp$13);
                              break;
                            }
                            case 18: {
                              const _bind$18 = _M0FP27ZSY22215gdsii13expect__ascii(_payload, "SNAME");
                              let _tmp$14;
                              if (_bind$18.$tag === 1) {
                                const _ok = _bind$18;
                                _tmp$14 = _ok._0;
                              } else {
                                const _err = _bind$18;
                                _try_err$4 = _err._0;
                                break _L$7;
                              }
                              _pe.sname = _tmp$14;
                              break;
                            }
                            case 26: {
                              const _bind$19 = _M0FP27ZSY22215gdsii16expect__bitarray(_payload, "STRANS");
                              let _tmp$15;
                              if (_bind$19.$tag === 1) {
                                const _ok = _bind$19;
                                _tmp$15 = _ok._0;
                              } else {
                                const _err = _bind$19;
                                _try_err$4 = _err._0;
                                break _L$7;
                              }
                              _pe.strans = _M0MP27ZSY22215gdsii6Strans10from__bits(_tmp$15);
                              break;
                            }
                            case 27: {
                              const _bind$20 = _M0FP27ZSY22215gdsii21expect__single__real8(_payload, "MAG");
                              let _tmp$16;
                              if (_bind$20.$tag === 1) {
                                const _ok = _bind$20;
                                _tmp$16 = _ok._0;
                              } else {
                                const _err = _bind$20;
                                _try_err$4 = _err._0;
                                break _L$7;
                              }
                              _pe.mag = new _M0DTPC16option6OptionGdE4Some(_tmp$16);
                              break;
                            }
                            case 28: {
                              const _bind$21 = _M0FP27ZSY22215gdsii21expect__single__real8(_payload, "ANGLE");
                              let _tmp$17;
                              if (_bind$21.$tag === 1) {
                                const _ok = _bind$21;
                                _tmp$17 = _ok._0;
                              } else {
                                const _err = _bind$21;
                                _try_err$4 = _err._0;
                                break _L$7;
                              }
                              _pe.angle = new _M0DTPC16option6OptionGdE4Some(_tmp$17);
                              break;
                            }
                            case 19: {
                              if (_payload.$tag === 2) {
                                const _Int2s = _payload;
                                const _xs = _Int2s._0;
                                if (_xs.len === 2) {
                                  if (0 >= _xs.len) {
                                    $panic();
                                  }
                                  _pe.cols = _xs.buf[0];
                                  if (1 >= _xs.len) {
                                    $panic();
                                  }
                                  _pe.rows = _xs.buf[1];
                                } else {
                                  _try_err$4 = new _M0DTPC15error5Error49ZSY2221_2fgdsii_2eGdsError_2eInvalidPayloadLength("COLROW requires 2 INT2 values");
                                  break _L$7;
                                }
                              } else {
                                _try_err$4 = new _M0DTPC15error5Error45ZSY2221_2fgdsii_2eGdsError_2eUnexpectedRecord("COLROW expects INT2 payload");
                                break _L$7;
                              }
                              break;
                            }
                            case 16: {
                              if (_payload.$tag === 3) {
                                const _Int4s = _payload;
                                const _xs = _Int4s._0;
                                if ((_xs.len % 2 | 0) === 0) {
                                  let _tmp$18 = 0;
                                  while (true) {
                                    const i = _tmp$18;
                                    if (i < _xs.len) {
                                      const _tmp$19 = _pe.points;
                                      if (i < 0 || i >= _xs.len) {
                                        $panic();
                                      }
                                      const _tmp$20 = _xs.buf[i];
                                      const _bind$22 = i + 1 | 0;
                                      if (_bind$22 < 0 || _bind$22 >= _xs.len) {
                                        $panic();
                                      }
                                      _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(_tmp$19, new _M0TP27ZSY22215gdsii5Point(_tmp$20, _xs.buf[_bind$22]));
                                      _tmp$18 = i + 2 | 0;
                                      continue;
                                    } else {
                                      break;
                                    }
                                  }
                                } else {
                                  _try_err$4 = new _M0DTPC15error5Error49ZSY2221_2fgdsii_2eGdsError_2eInvalidPayloadLength("XY coordinates must be 8-byte aligned pairs");
                                  break _L$7;
                                }
                              } else {
                                _try_err$4 = new _M0DTPC15error5Error45ZSY2221_2fgdsii_2eGdsError_2eUnexpectedRecord("XY expects INT4 payload");
                                break _L$7;
                              }
                              break;
                            }
                            case 25: {
                              const _bind$22 = _M0FP27ZSY22215gdsii13expect__ascii(_payload, "STRING");
                              let _tmp$18;
                              if (_bind$22.$tag === 1) {
                                const _ok = _bind$22;
                                _tmp$18 = _ok._0;
                              } else {
                                const _err = _bind$22;
                                _try_err$4 = _err._0;
                                break _L$7;
                              }
                              _pe.text = _tmp$18;
                              break;
                            }
                            case 43: {
                              const _bind$23 = _M0FP27ZSY22215gdsii20expect__single__int2(_payload, "PROPATTR");
                              let _tmp$19;
                              if (_bind$23.$tag === 1) {
                                const _ok = _bind$23;
                                _tmp$19 = _ok._0;
                              } else {
                                const _err = _bind$23;
                                _try_err$4 = _err._0;
                                break _L$7;
                              }
                              _pe.pending_propattr = _tmp$19;
                              break;
                            }
                            case 44: {
                              const _bind$24 = _M0FP27ZSY22215gdsii13expect__ascii(_payload, "PROPVALUE");
                              let v;
                              if (_bind$24.$tag === 1) {
                                const _ok = _bind$24;
                                v = _ok._0;
                              } else {
                                const _err = _bind$24;
                                _try_err$4 = _err._0;
                                break _L$7;
                              }
                              const _bind$25 = _pe.pending_propattr;
                              if (_bind$25 === undefined) {
                                _try_err$4 = new _M0DTPC15error5Error45ZSY2221_2fgdsii_2eGdsError_2eUnexpectedRecord("PROPVALUE without preceding PROPATTR");
                                break _L$7;
                              } else {
                                const _Some$2 = _bind$25;
                                const _a = _Some$2;
                                _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(_pe.properties, new _M0TP27ZSY22215gdsii8Property(_a, v));
                                _pe.pending_propattr = undefined;
                              }
                              break;
                            }
                            default: {
                              _try_err$4 = new _M0DTPC15error5Error45ZSY2221_2fgdsii_2eGdsError_2eUnexpectedRecord(`Unexpected record inside element: ${_M0FPC15debug10to__stringGRP27ZSY22215gdsii10RecordTypeE(rec_type)}`);
                              break _L$7;
                            }
                          }
                          break _L$8;
                        }
                        const _bind$10 = _M0FP27ZSY22215gdsii20expect__single__int2(_payload, "DATATYPE");
                        let _tmp$6;
                        if (_bind$10.$tag === 1) {
                          const _ok = _bind$10;
                          _tmp$6 = _ok._0;
                        } else {
                          const _err = _bind$10;
                          _try_err$4 = _err._0;
                          break _L$7;
                        }
                        _pe.sub_type = _tmp$6;
                      }
                      step_res = new _M0DTPB6ResultGuRP27ZSY22215gdsii8GdsErrorE2Ok(undefined);
                      break _L$6;
                    }
                    step_res = new _M0DTPB6ResultGuRP27ZSY22215gdsii8GdsErrorE3Err(_try_err$4);
                  }
                  if (step_res.$tag === 0) {
                    const _Err = step_res;
                    const _e = _Err._0;
                    let code;
                    if (_e.$tag === 13) {
                      code = "GDS-E003";
                    } else {
                      code = "GDS-E005";
                    }
                    _M0FP27ZSY22215gdsii11push__issue(issues, 0, code, idx, offset, _M0MPC16option6Option10unwrap__orGRPB5ArrayGRP27ZSY22215gdsii11FlatPolygonEE(cur_cell_name, ""), _M0MP27ZSY22215gdsii8GdsError10to__string(_e));
                  }
                }
              }
            }
            break _L$2;
          }
          if (!in_cell) {
            _M0FP27ZSY22215gdsii11push__issue(issues, 0, "GDS-E005", idx, offset, "", "Element appeared outside structure");
            continue;
          }
          const _bind$6 = cur_elem;
          if (_bind$6 === undefined) {
          } else {
            _M0FP27ZSY22215gdsii11push__issue(issues, 0, "GDS-E004", idx, offset, _M0MPC16option6Option10unwrap__orGRPB5ArrayGRP27ZSY22215gdsii11FlatPolygonEE(cur_cell_name, ""), "New element started before previous ENDEL");
          }
          let kind;
          switch (rec_type.$tag) {
            case 8: {
              kind = 0;
              break;
            }
            case 9: {
              kind = 1;
              break;
            }
            case 10: {
              kind = 2;
              break;
            }
            case 11: {
              kind = 3;
              break;
            }
            case 12: {
              kind = 4;
              break;
            }
            case 45: {
              kind = 5;
              break;
            }
            default: {
              kind = 6;
            }
          }
          cur_elem = _M0MP27ZSY22215gdsii11PendingElem3new(kind);
          cur_elem_rec_idx = idx;
          cur_elem_offset = offset;
        }
      }
      continue;
    } else {
      break;
    }
  }
  if (!seen_libname && seen_header) {
    _M0FP27ZSY22215gdsii11push__issue(issues, 0, "GDS-E004", rec_idx, pos, "", "Missing required LIBNAME record");
  }
  if (!seen_units && seen_header) {
    _M0FP27ZSY22215gdsii11push__issue(issues, 0, "GDS-E004", rec_idx, pos, "", "Missing required UNITS record");
  }
  if (!seen_endlib) {
    _M0FP27ZSY22215gdsii11push__issue(issues, 0, "GDS-E004", rec_idx, pos, _M0MPC16option6Option10unwrap__orGRPB5ArrayGRP27ZSY22215gdsii11FlatPolygonEE(cur_cell_name, ""), "Stream terminated before ENDLIB");
  }
  const lib = new _M0TP27ZSY22215gdsii10GdsLibrary(version, lib_name, lib_mod, lib_acc, u_unit, m_unit, new _M0TPB5ArrayGsE([], 0), new _M0TPB5ArrayGsE([], 0), undefined, undefined, cells);
  _M0FP27ZSY22215gdsii37audit__library__hierarchy__and__cells(issues, lib, grid_dbu, false);
  return _M0FP27ZSY22215gdsii13build__report(issues, rec_idx, cells.len);
}
function _M0FPC28encoding4utf814encode_2einner(str, bom) {
  return _M0FPC28encoding4utf816encode__utf8__js(str.str, str.start, str.end - str.start | 0, bom);
}
function _M0FPC28encoding4utf821decode__lossy_2einner(bytes, ignore_bom) {
  return _M0FPC28encoding4utf823decode__utf8__lossy__js(bytes.buf, bytes.start, bytes.end - bytes.start | 0, !ignore_bom);
}
function _M0FP27zsy222113gdsii__bridge9reset__in() {
  _M0MPC15array5Array5clearGyE(_M0FP27zsy222113gdsii__bridge9in__bytes);
}
function _M0FP27zsy222113gdsii__bridge8push__in(b) {
  _M0MPC15array5Array4pushGyE(_M0FP27zsy222113gdsii__bridge9in__bytes, b & 255);
}
function _M0FP27zsy222113gdsii__bridge8out__len() {
  return _M0FP27zsy222113gdsii__bridge10out__bytes.len;
}
function _M0FP27zsy222113gdsii__bridge9out__byte(i) {
  if (i >= 0 && i < _M0FP27zsy222113gdsii__bridge10out__bytes.len) {
    if (i < 0 || i >= _M0FP27zsy222113gdsii__bridge10out__bytes.len) {
      $panic();
    }
    return _M0FP27zsy222113gdsii__bridge10out__bytes.buf[i];
  } else {
    return 0;
  }
}
function _M0FP27zsy222113gdsii__bridge15set__out__bytes(bs) {
  _M0MPC15array5Array5clearGyE(_M0FP27zsy222113gdsii__bridge10out__bytes);
  const _bind = bs.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const b = bs[_];
      _M0MPC15array5Array4pushGyE(_M0FP27zsy222113gdsii__bridge10out__bytes, b);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP27zsy222113gdsii__bridge13set__out__str(s) {
  _M0FP27zsy222113gdsii__bridge15set__out__bytes(_M0FPC28encoding4utf814encode_2einner(new _M0TPC16string10StringView(s, 0, s.length), false));
}
function _M0FP27zsy222113gdsii__bridge16write__json__str(sb, s) {
  const _p = _M0MPC14json4Json17stringify_2einner(new _M0DTPC14json4Json6String(s), false, 0, undefined);
  sb.val = `${sb.val}${_p}`;
}
function _M0FP27zsy222113gdsii__bridge17write__bbox__json(sb, bb) {
  if (bb === undefined) {
    const _p = "null";
    sb.val = `${sb.val}${_p}`;
    return;
  } else {
    const _Some = bb;
    const _b = _Some;
    const _p = "{\"min_x\":";
    sb.val = `${sb.val}${_p}`;
    const _p$2 = String(_b.min_x);
    sb.val = `${sb.val}${_p$2}`;
    const _p$3 = ",\"min_y\":";
    sb.val = `${sb.val}${_p$3}`;
    const _p$4 = String(_b.min_y);
    sb.val = `${sb.val}${_p$4}`;
    const _p$5 = ",\"max_x\":";
    sb.val = `${sb.val}${_p$5}`;
    const _p$6 = String(_b.max_x);
    sb.val = `${sb.val}${_p$6}`;
    const _p$7 = ",\"max_y\":";
    sb.val = `${sb.val}${_p$7}`;
    const _p$8 = String(_b.max_y);
    sb.val = `${sb.val}${_p$8}`;
    _M0IPB13StringBuilderPB6Logger11write__char(sb, 125);
    return;
  }
}
function _M0FP27zsy222113gdsii__bridge19write__points__json(sb, pts) {
  _M0IPB13StringBuilderPB6Logger11write__char(sb, 91);
  const _bind = pts.len;
  const _bind$2 = pts.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const p = _bind$2[i];
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
      }
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 91);
      const _p = _M0MPC13int3Int18to__string_2einner(p.x, 10);
      sb.val = `${sb.val}${_p}`;
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
      const _p$2 = _M0MPC13int3Int18to__string_2einner(p.y, 10);
      sb.val = `${sb.val}${_p$2}`;
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 93);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(sb, 93);
}
function _M0FP27zsy222113gdsii__bridge22write__points__f__json(sb, pts) {
  _M0IPB13StringBuilderPB6Logger11write__char(sb, 91);
  const _bind = pts.len;
  const _bind$2 = pts.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const p = _bind$2[i];
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
      }
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 91);
      const _p = String(p.x);
      sb.val = `${sb.val}${_p}`;
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
      const _p$2 = String(p.y);
      sb.val = `${sb.val}${_p$2}`;
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 93);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(sb, 93);
}
function _M0FP27zsy222113gdsii__bridge18write__props__json(sb, props) {
  _M0IPB13StringBuilderPB6Logger11write__char(sb, 91);
  const _bind = props.len;
  const _bind$2 = props.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const pr = _bind$2[i];
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
      }
      const _p = "{\"attr\":";
      sb.val = `${sb.val}${_p}`;
      const _p$2 = _M0MPC13int3Int18to__string_2einner(pr.attr, 10);
      sb.val = `${sb.val}${_p$2}`;
      const _p$3 = ",\"value\":";
      sb.val = `${sb.val}${_p$3}`;
      _M0FP27zsy222113gdsii__bridge16write__json__str(sb, pr.value);
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 125);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(sb, 93);
}
function _M0FP27zsy222113gdsii__bridge19write__strans__json(sb, st) {
  if (st === undefined) {
    const _p = "null";
    sb.val = `${sb.val}${_p}`;
    return;
  } else {
    const _Some = st;
    const _s = _Some;
    const _p = "{\"reflection_x\":";
    sb.val = `${sb.val}${_p}`;
    const _p$2 = _s.reflection_x ? "true" : "false";
    sb.val = `${sb.val}${_p$2}`;
    const _p$3 = ",\"abs_mag\":";
    sb.val = `${sb.val}${_p$3}`;
    const _p$4 = _s.abs_mag ? "true" : "false";
    sb.val = `${sb.val}${_p$4}`;
    const _p$5 = ",\"abs_angle\":";
    sb.val = `${sb.val}${_p$5}`;
    const _p$6 = _s.abs_angle ? "true" : "false";
    sb.val = `${sb.val}${_p$6}`;
    _M0IPB13StringBuilderPB6Logger11write__char(sb, 125);
    return;
  }
}
function _M0FP27zsy222113gdsii__bridge18write__opt__double(sb, v) {
  if (v.$tag === 0) {
    const _p = "null";
    sb.val = `${sb.val}${_p}`;
    return;
  } else {
    const _Some = v;
    const _x = _Some._0;
    const _p = String(_x);
    sb.val = `${sb.val}${_p}`;
    return;
  }
}
function _M0FP27zsy222113gdsii__bridge15write__opt__int(sb, v) {
  if (v === undefined) {
    const _p = "null";
    sb.val = `${sb.val}${_p}`;
    return;
  } else {
    const _Some = v;
    const _x = _Some;
    const _p = _M0MPC13int3Int18to__string_2einner(_x, 10);
    sb.val = `${sb.val}${_p}`;
    return;
  }
}
function _M0FP27zsy222113gdsii__bridge18write__audit__json(sb, rep) {
  const _p = "{\"error_count\":";
  sb.val = `${sb.val}${_p}`;
  const _p$2 = _M0MPC13int3Int18to__string_2einner(rep.error_count, 10);
  sb.val = `${sb.val}${_p$2}`;
  const _p$3 = ",\"warning_count\":";
  sb.val = `${sb.val}${_p$3}`;
  const _p$4 = _M0MPC13int3Int18to__string_2einner(rep.warning_count, 10);
  sb.val = `${sb.val}${_p$4}`;
  const _p$5 = ",\"record_count\":";
  sb.val = `${sb.val}${_p$5}`;
  const _p$6 = _M0MPC13int3Int18to__string_2einner(rep.record_count, 10);
  sb.val = `${sb.val}${_p$6}`;
  const _p$7 = ",\"cell_count\":";
  sb.val = `${sb.val}${_p$7}`;
  const _p$8 = _M0MPC13int3Int18to__string_2einner(rep.cell_count, 10);
  sb.val = `${sb.val}${_p$8}`;
  const _p$9 = ",\"issues\":[";
  sb.val = `${sb.val}${_p$9}`;
  const _bind = rep.issues;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind$2) {
      const iss = _bind$3[i];
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
      }
      const _p$10 = "{\"severity\":";
      sb.val = `${sb.val}${_p$10}`;
      const _bind$4 = iss.severity;
      let sev;
      if (_bind$4 === 0) {
        sev = "error";
      } else {
        sev = "warning";
      }
      _M0FP27zsy222113gdsii__bridge16write__json__str(sb, sev);
      const _p$11 = ",\"code\":";
      sb.val = `${sb.val}${_p$11}`;
      _M0FP27zsy222113gdsii__bridge16write__json__str(sb, iss.code);
      const _p$12 = ",\"record_index\":";
      sb.val = `${sb.val}${_p$12}`;
      const _p$13 = _M0MPC13int3Int18to__string_2einner(iss.record_index, 10);
      sb.val = `${sb.val}${_p$13}`;
      const _p$14 = ",\"byte_offset\":";
      sb.val = `${sb.val}${_p$14}`;
      const _p$15 = _M0MPC13int3Int18to__string_2einner(iss.byte_offset, 10);
      sb.val = `${sb.val}${_p$15}`;
      const _p$16 = ",\"cell_name\":";
      sb.val = `${sb.val}${_p$16}`;
      _M0FP27zsy222113gdsii__bridge16write__json__str(sb, iss.cell_name);
      const _p$17 = ",\"message\":";
      sb.val = `${sb.val}${_p$17}`;
      _M0FP27zsy222113gdsii__bridge16write__json__str(sb, iss.message);
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 125);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$10 = "]}";
  sb.val = `${sb.val}${_p$10}`;
}
function _M0FP27zsy222113gdsii__bridge20write__density__json(sb, rep) {
  const _p = "{\"cell_name\":";
  sb.val = `${sb.val}${_p}`;
  _M0FP27zsy222113gdsii__bridge16write__json__str(sb, rep.cell_name);
  const _p$2 = ",\"chip_bbox\":";
  sb.val = `${sb.val}${_p$2}`;
  _M0FP27zsy222113gdsii__bridge17write__bbox__json(sb, rep.chip_bbox);
  const _p$3 = ",\"chip_area_um2\":";
  sb.val = `${sb.val}${_p$3}`;
  const _p$4 = String(rep.chip_area_um2);
  sb.val = `${sb.val}${_p$4}`;
  const _p$5 = ",\"max_tile_density\":";
  sb.val = `${sb.val}${_p$5}`;
  const _p$6 = String(rep.max_tile_density);
  sb.val = `${sb.val}${_p$6}`;
  const _p$7 = ",\"min_tile_density\":";
  sb.val = `${sb.val}${_p$7}`;
  const _p$8 = String(rep.min_tile_density);
  sb.val = `${sb.val}${_p$8}`;
  const _p$9 = ",\"layers\":[";
  sb.val = `${sb.val}${_p$9}`;
  const _bind = rep.layers;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind$2) {
      const l = _bind$3[i];
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
      }
      const _p$10 = "{\"layer\":";
      sb.val = `${sb.val}${_p$10}`;
      const _p$11 = _M0MPC13int3Int18to__string_2einner(l.layer, 10);
      sb.val = `${sb.val}${_p$11}`;
      const _p$12 = ",\"datatype\":";
      sb.val = `${sb.val}${_p$12}`;
      const _p$13 = _M0MPC13int3Int18to__string_2einner(l.datatype, 10);
      sb.val = `${sb.val}${_p$13}`;
      const _p$14 = ",\"polygon_count\":";
      sb.val = `${sb.val}${_p$14}`;
      const _p$15 = _M0MPC13int3Int18to__string_2einner(l.polygon_count, 10);
      sb.val = `${sb.val}${_p$15}`;
      const _p$16 = ",\"area_dbu2\":";
      sb.val = `${sb.val}${_p$16}`;
      const _p$17 = String(l.area_dbu2);
      sb.val = `${sb.val}${_p$17}`;
      const _p$18 = ",\"area_um2\":";
      sb.val = `${sb.val}${_p$18}`;
      const _p$19 = String(l.area_um2);
      sb.val = `${sb.val}${_p$19}`;
      const _p$20 = ",\"density_ratio\":";
      sb.val = `${sb.val}${_p$20}`;
      const _p$21 = String(l.density_ratio);
      sb.val = `${sb.val}${_p$21}`;
      const _p$22 = ",\"bbox\":";
      sb.val = `${sb.val}${_p$22}`;
      _M0FP27zsy222113gdsii__bridge17write__bbox__json(sb, l.bbox);
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 125);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$10 = "],\"tiles\":[";
  sb.val = `${sb.val}${_p$10}`;
  const _bind$4 = rep.tiles;
  const _bind$5 = _bind$4.len;
  const _bind$6 = _bind$4.buf;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < _bind$5) {
      const t = _bind$6[i];
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
      }
      const _p$11 = "{\"col\":";
      sb.val = `${sb.val}${_p$11}`;
      const _p$12 = _M0MPC13int3Int18to__string_2einner(t.col, 10);
      sb.val = `${sb.val}${_p$12}`;
      const _p$13 = ",\"row\":";
      sb.val = `${sb.val}${_p$13}`;
      const _p$14 = _M0MPC13int3Int18to__string_2einner(t.row, 10);
      sb.val = `${sb.val}${_p$14}`;
      const _p$15 = ",\"density_ratio\":";
      sb.val = `${sb.val}${_p$15}`;
      const _p$16 = String(t.density_ratio);
      sb.val = `${sb.val}${_p$16}`;
      const _p$17 = ",\"bbox\":";
      sb.val = `${sb.val}${_p$17}`;
      _M0FP27zsy222113gdsii__bridge17write__bbox__json(sb, t.bbox);
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 125);
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$11 = "]}";
  sb.val = `${sb.val}${_p$11}`;
}
function _M0FP27zsy222113gdsii__bridge20write__element__json(sb, elem) {
  switch (elem.$tag) {
    case 0: {
      const _Boundary = elem;
      const _b = _Boundary._0;
      const _p = "{\"kind\":\"boundary\",\"layer\":";
      sb.val = `${sb.val}${_p}`;
      const _p$2 = _M0MPC13int3Int18to__string_2einner(_b.layer, 10);
      sb.val = `${sb.val}${_p$2}`;
      const _p$3 = ",\"datatype\":";
      sb.val = `${sb.val}${_p$3}`;
      const _p$4 = _M0MPC13int3Int18to__string_2einner(_b.datatype, 10);
      sb.val = `${sb.val}${_p$4}`;
      const _p$5 = ",\"points\":";
      sb.val = `${sb.val}${_p$5}`;
      _M0FP27zsy222113gdsii__bridge19write__points__json(sb, _b.points);
      const _p$6 = ",\"properties\":";
      sb.val = `${sb.val}${_p$6}`;
      _M0FP27zsy222113gdsii__bridge18write__props__json(sb, _b.properties);
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 125);
      return;
    }
    case 1: {
      const _Path = elem;
      const _p$7 = _Path._0;
      const _p$8 = "{\"kind\":\"path\",\"layer\":";
      sb.val = `${sb.val}${_p$8}`;
      const _p$9 = _M0MPC13int3Int18to__string_2einner(_p$7.layer, 10);
      sb.val = `${sb.val}${_p$9}`;
      const _p$10 = ",\"datatype\":";
      sb.val = `${sb.val}${_p$10}`;
      const _p$11 = _M0MPC13int3Int18to__string_2einner(_p$7.datatype, 10);
      sb.val = `${sb.val}${_p$11}`;
      const _p$12 = ",\"path_type\":";
      sb.val = `${sb.val}${_p$12}`;
      const _p$13 = _M0MPC13int3Int18to__string_2einner(_p$7.path_type, 10);
      sb.val = `${sb.val}${_p$13}`;
      const _p$14 = ",\"width\":";
      sb.val = `${sb.val}${_p$14}`;
      const _p$15 = _M0MPC13int3Int18to__string_2einner(_p$7.width, 10);
      sb.val = `${sb.val}${_p$15}`;
      const _p$16 = ",\"bgn_extn\":";
      sb.val = `${sb.val}${_p$16}`;
      _M0FP27zsy222113gdsii__bridge15write__opt__int(sb, _p$7.bgn_extn);
      const _p$17 = ",\"end_extn\":";
      sb.val = `${sb.val}${_p$17}`;
      _M0FP27zsy222113gdsii__bridge15write__opt__int(sb, _p$7.end_extn);
      const _p$18 = ",\"points\":";
      sb.val = `${sb.val}${_p$18}`;
      _M0FP27zsy222113gdsii__bridge19write__points__json(sb, _p$7.points);
      const _p$19 = ",\"polygon\":";
      sb.val = `${sb.val}${_p$19}`;
      _M0FP27zsy222113gdsii__bridge22write__points__f__json(sb, _M0FP27ZSY22215gdsii25path__to__polygon_2einner(_p$7, 16));
      const _p$20 = ",\"properties\":";
      sb.val = `${sb.val}${_p$20}`;
      _M0FP27zsy222113gdsii__bridge18write__props__json(sb, _p$7.properties);
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 125);
      return;
    }
    case 2: {
      const _Sref = elem;
      const _s = _Sref._0;
      const _p$21 = "{\"kind\":\"sref\",\"sname\":";
      sb.val = `${sb.val}${_p$21}`;
      _M0FP27zsy222113gdsii__bridge16write__json__str(sb, _s.sname);
      const _p$22 = ",\"strans\":";
      sb.val = `${sb.val}${_p$22}`;
      _M0FP27zsy222113gdsii__bridge19write__strans__json(sb, _s.strans);
      const _p$23 = ",\"mag\":";
      sb.val = `${sb.val}${_p$23}`;
      _M0FP27zsy222113gdsii__bridge18write__opt__double(sb, _s.mag);
      const _p$24 = ",\"angle\":";
      sb.val = `${sb.val}${_p$24}`;
      _M0FP27zsy222113gdsii__bridge18write__opt__double(sb, _s.angle);
      const _p$25 = ",\"origin\":[";
      sb.val = `${sb.val}${_p$25}`;
      const _p$26 = _M0MPC13int3Int18to__string_2einner(_s.origin.x, 10);
      sb.val = `${sb.val}${_p$26}`;
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
      const _p$27 = _M0MPC13int3Int18to__string_2einner(_s.origin.y, 10);
      sb.val = `${sb.val}${_p$27}`;
      const _p$28 = "],\"properties\":";
      sb.val = `${sb.val}${_p$28}`;
      _M0FP27zsy222113gdsii__bridge18write__props__json(sb, _s.properties);
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 125);
      return;
    }
    case 3: {
      const _Aref = elem;
      const _a = _Aref._0;
      const _p$29 = "{\"kind\":\"aref\",\"sname\":";
      sb.val = `${sb.val}${_p$29}`;
      _M0FP27zsy222113gdsii__bridge16write__json__str(sb, _a.sname);
      const _p$30 = ",\"cols\":";
      sb.val = `${sb.val}${_p$30}`;
      const _p$31 = _M0MPC13int3Int18to__string_2einner(_a.cols, 10);
      sb.val = `${sb.val}${_p$31}`;
      const _p$32 = ",\"rows\":";
      sb.val = `${sb.val}${_p$32}`;
      const _p$33 = _M0MPC13int3Int18to__string_2einner(_a.rows, 10);
      sb.val = `${sb.val}${_p$33}`;
      const _p$34 = ",\"strans\":";
      sb.val = `${sb.val}${_p$34}`;
      _M0FP27zsy222113gdsii__bridge19write__strans__json(sb, _a.strans);
      const _p$35 = ",\"mag\":";
      sb.val = `${sb.val}${_p$35}`;
      _M0FP27zsy222113gdsii__bridge18write__opt__double(sb, _a.mag);
      const _p$36 = ",\"angle\":";
      sb.val = `${sb.val}${_p$36}`;
      _M0FP27zsy222113gdsii__bridge18write__opt__double(sb, _a.angle);
      const _p$37 = ",\"origin\":[";
      sb.val = `${sb.val}${_p$37}`;
      const _p$38 = _M0MPC13int3Int18to__string_2einner(_a.origin.x, 10);
      sb.val = `${sb.val}${_p$38}`;
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
      const _p$39 = _M0MPC13int3Int18to__string_2einner(_a.origin.y, 10);
      sb.val = `${sb.val}${_p$39}`;
      const _p$40 = "],\"col_end\":[";
      sb.val = `${sb.val}${_p$40}`;
      const _p$41 = _M0MPC13int3Int18to__string_2einner(_a.col_end.x, 10);
      sb.val = `${sb.val}${_p$41}`;
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
      const _p$42 = _M0MPC13int3Int18to__string_2einner(_a.col_end.y, 10);
      sb.val = `${sb.val}${_p$42}`;
      const _p$43 = "],\"row_end\":[";
      sb.val = `${sb.val}${_p$43}`;
      const _p$44 = _M0MPC13int3Int18to__string_2einner(_a.row_end.x, 10);
      sb.val = `${sb.val}${_p$44}`;
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
      const _p$45 = _M0MPC13int3Int18to__string_2einner(_a.row_end.y, 10);
      sb.val = `${sb.val}${_p$45}`;
      const _p$46 = "],\"properties\":";
      sb.val = `${sb.val}${_p$46}`;
      _M0FP27zsy222113gdsii__bridge18write__props__json(sb, _a.properties);
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 125);
      return;
    }
    case 4: {
      const _Text = elem;
      const _t = _Text._0;
      const _p$47 = "{\"kind\":\"text\",\"layer\":";
      sb.val = `${sb.val}${_p$47}`;
      const _p$48 = _M0MPC13int3Int18to__string_2einner(_t.layer, 10);
      sb.val = `${sb.val}${_p$48}`;
      const _p$49 = ",\"texttype\":";
      sb.val = `${sb.val}${_p$49}`;
      const _p$50 = _M0MPC13int3Int18to__string_2einner(_t.texttype, 10);
      sb.val = `${sb.val}${_p$50}`;
      const _p$51 = ",\"presentation\":";
      sb.val = `${sb.val}${_p$51}`;
      const _bind = _t.presentation;
      if (_bind === undefined) {
        const _p$52 = "null";
        sb.val = `${sb.val}${_p$52}`;
      } else {
        const _Some = _bind;
        const _pres = _Some;
        const _p$52 = "{\"font\":";
        sb.val = `${sb.val}${_p$52}`;
        const _p$53 = _M0MPC13int3Int18to__string_2einner(_pres.font, 10);
        sb.val = `${sb.val}${_p$53}`;
        const _p$54 = ",\"vertical\":";
        sb.val = `${sb.val}${_p$54}`;
        const _p$55 = _M0MPC13int3Int18to__string_2einner(_pres.vertical, 10);
        sb.val = `${sb.val}${_p$55}`;
        const _p$56 = ",\"horizontal\":";
        sb.val = `${sb.val}${_p$56}`;
        const _p$57 = _M0MPC13int3Int18to__string_2einner(_pres.horizontal, 10);
        sb.val = `${sb.val}${_p$57}`;
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 125);
      }
      const _p$52 = ",\"strans\":";
      sb.val = `${sb.val}${_p$52}`;
      _M0FP27zsy222113gdsii__bridge19write__strans__json(sb, _t.strans);
      const _p$53 = ",\"mag\":";
      sb.val = `${sb.val}${_p$53}`;
      _M0FP27zsy222113gdsii__bridge18write__opt__double(sb, _t.mag);
      const _p$54 = ",\"angle\":";
      sb.val = `${sb.val}${_p$54}`;
      _M0FP27zsy222113gdsii__bridge18write__opt__double(sb, _t.angle);
      const _p$55 = ",\"origin\":[";
      sb.val = `${sb.val}${_p$55}`;
      const _p$56 = _M0MPC13int3Int18to__string_2einner(_t.origin.x, 10);
      sb.val = `${sb.val}${_p$56}`;
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
      const _p$57 = _M0MPC13int3Int18to__string_2einner(_t.origin.y, 10);
      sb.val = `${sb.val}${_p$57}`;
      const _p$58 = "],\"text\":";
      sb.val = `${sb.val}${_p$58}`;
      _M0FP27zsy222113gdsii__bridge16write__json__str(sb, _t.text);
      const _p$59 = ",\"properties\":";
      sb.val = `${sb.val}${_p$59}`;
      _M0FP27zsy222113gdsii__bridge18write__props__json(sb, _t.properties);
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 125);
      return;
    }
    case 5: {
      const _Box = elem;
      const _bx = _Box._0;
      const _p$60 = "{\"kind\":\"box\",\"layer\":";
      sb.val = `${sb.val}${_p$60}`;
      const _p$61 = _M0MPC13int3Int18to__string_2einner(_bx.layer, 10);
      sb.val = `${sb.val}${_p$61}`;
      const _p$62 = ",\"boxtype\":";
      sb.val = `${sb.val}${_p$62}`;
      const _p$63 = _M0MPC13int3Int18to__string_2einner(_bx.boxtype, 10);
      sb.val = `${sb.val}${_p$63}`;
      const _p$64 = ",\"points\":";
      sb.val = `${sb.val}${_p$64}`;
      _M0FP27zsy222113gdsii__bridge19write__points__json(sb, _bx.points);
      const _p$65 = ",\"properties\":";
      sb.val = `${sb.val}${_p$65}`;
      _M0FP27zsy222113gdsii__bridge18write__props__json(sb, _bx.properties);
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 125);
      return;
    }
    default: {
      const _Node = elem;
      const _nd = _Node._0;
      const _p$66 = "{\"kind\":\"node\",\"layer\":";
      sb.val = `${sb.val}${_p$66}`;
      const _p$67 = _M0MPC13int3Int18to__string_2einner(_nd.layer, 10);
      sb.val = `${sb.val}${_p$67}`;
      const _p$68 = ",\"nodetype\":";
      sb.val = `${sb.val}${_p$68}`;
      const _p$69 = _M0MPC13int3Int18to__string_2einner(_nd.nodetype, 10);
      sb.val = `${sb.val}${_p$69}`;
      const _p$70 = ",\"points\":";
      sb.val = `${sb.val}${_p$70}`;
      _M0FP27zsy222113gdsii__bridge19write__points__json(sb, _nd.points);
      const _p$71 = ",\"properties\":";
      sb.val = `${sb.val}${_p$71}`;
      _M0FP27zsy222113gdsii__bridge18write__props__json(sb, _nd.properties);
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 125);
      return;
    }
  }
}
function _M0FP27zsy222113gdsii__bridge17write__flat__json(sb, flat) {
  const _p = "{\"ok\":true,\"name\":";
  sb.val = `${sb.val}${_p}`;
  _M0FP27zsy222113gdsii__bridge16write__json__str(sb, flat.name);
  const _p$2 = ",\"bbox\":";
  sb.val = `${sb.val}${_p$2}`;
  _M0FP27zsy222113gdsii__bridge17write__bbox__json(sb, flat.bbox);
  const _p$3 = ",\"polygons\":[";
  sb.val = `${sb.val}${_p$3}`;
  const _bind = flat.polygons;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind$2) {
      const poly = _bind$3[i];
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
      }
      const _p$4 = "{\"layer\":";
      sb.val = `${sb.val}${_p$4}`;
      const _p$5 = _M0MPC13int3Int18to__string_2einner(poly.layer, 10);
      sb.val = `${sb.val}${_p$5}`;
      const _p$6 = ",\"datatype\":";
      sb.val = `${sb.val}${_p$6}`;
      const _p$7 = _M0MPC13int3Int18to__string_2einner(poly.datatype, 10);
      sb.val = `${sb.val}${_p$7}`;
      const _p$8 = ",\"source_cell\":";
      sb.val = `${sb.val}${_p$8}`;
      _M0FP27zsy222113gdsii__bridge16write__json__str(sb, poly.source_cell);
      const _p$9 = ",\"points\":";
      sb.val = `${sb.val}${_p$9}`;
      _M0FP27zsy222113gdsii__bridge22write__points__f__json(sb, poly.points);
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 125);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$4 = "],\"texts\":[";
  sb.val = `${sb.val}${_p$4}`;
  const _bind$4 = flat.texts;
  const _bind$5 = _bind$4.len;
  const _bind$6 = _bind$4.buf;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < _bind$5) {
      const tx = _bind$6[i];
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
      }
      const _p$5 = "{\"layer\":";
      sb.val = `${sb.val}${_p$5}`;
      const _p$6 = _M0MPC13int3Int18to__string_2einner(tx.layer, 10);
      sb.val = `${sb.val}${_p$6}`;
      const _p$7 = ",\"texttype\":";
      sb.val = `${sb.val}${_p$7}`;
      const _p$8 = _M0MPC13int3Int18to__string_2einner(tx.texttype, 10);
      sb.val = `${sb.val}${_p$8}`;
      const _p$9 = ",\"x\":";
      sb.val = `${sb.val}${_p$9}`;
      const _p$10 = String(tx.position.x);
      sb.val = `${sb.val}${_p$10}`;
      const _p$11 = ",\"y\":";
      sb.val = `${sb.val}${_p$11}`;
      const _p$12 = String(tx.position.y);
      sb.val = `${sb.val}${_p$12}`;
      const _p$13 = ",\"text\":";
      sb.val = `${sb.val}${_p$13}`;
      _M0FP27zsy222113gdsii__bridge16write__json__str(sb, tx.text);
      const _p$14 = ",\"angle\":";
      sb.val = `${sb.val}${_p$14}`;
      const _p$15 = String(tx.angle);
      sb.val = `${sb.val}${_p$15}`;
      const _p$16 = ",\"mag\":";
      sb.val = `${sb.val}${_p$16}`;
      const _p$17 = String(tx.mag);
      sb.val = `${sb.val}${_p$17}`;
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 125);
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$5 = "]}";
  sb.val = `${sb.val}${_p$5}`;
}
function _M0FP27zsy222113gdsii__bridge20write__library__json(sb, lib, audit) {
  const dag = _M0FP27ZSY22215gdsii16build__cell__dag(lib);
  const _p = "{\"ok\":true,\"version\":";
  sb.val = `${sb.val}${_p}`;
  const _p$2 = _M0MPC13int3Int18to__string_2einner(lib.version, 10);
  sb.val = `${sb.val}${_p$2}`;
  const _p$3 = ",\"name\":";
  sb.val = `${sb.val}${_p$3}`;
  _M0FP27zsy222113gdsii__bridge16write__json__str(sb, lib.name);
  const _p$4 = ",\"user_unit_per_dbu\":";
  sb.val = `${sb.val}${_p$4}`;
  const _p$5 = String(lib.user_unit_per_dbu);
  sb.val = `${sb.val}${_p$5}`;
  const _p$6 = ",\"meters_per_dbu\":";
  sb.val = `${sb.val}${_p$6}`;
  const _p$7 = String(lib.meters_per_dbu);
  sb.val = `${sb.val}${_p$7}`;
  const _p$8 = ",\"top_cells\":[";
  sb.val = `${sb.val}${_p$8}`;
  const _bind = dag.top_cells;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind$2) {
      const tc = _bind$3[i];
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
      }
      _M0FP27zsy222113gdsii__bridge16write__json__str(sb, tc);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$9 = "],\"dag\":{\"edges\":[";
  sb.val = `${sb.val}${_p$9}`;
  const _bind$4 = dag.edges;
  const _bind$5 = _bind$4.len;
  const _bind$6 = _bind$4.buf;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < _bind$5) {
      const e = _bind$6[i];
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
      }
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 91);
      _M0FP27zsy222113gdsii__bridge16write__json__str(sb, e._0);
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
      _M0FP27zsy222113gdsii__bridge16write__json__str(sb, e._1);
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 93);
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$10 = "],\"dangling_refs\":[";
  sb.val = `${sb.val}${_p$10}`;
  const _bind$7 = dag.dangling_refs;
  const _bind$8 = _bind$7.len;
  const _bind$9 = _bind$7.buf;
  let _tmp$3 = 0;
  while (true) {
    const i = _tmp$3;
    if (i < _bind$8) {
      const d = _bind$9[i];
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
      }
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 91);
      _M0FP27zsy222113gdsii__bridge16write__json__str(sb, d._0);
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
      _M0FP27zsy222113gdsii__bridge16write__json__str(sb, d._1);
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 93);
      _tmp$3 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$11 = "],\"cycles\":[";
  sb.val = `${sb.val}${_p$11}`;
  const _bind$10 = dag.cycles;
  const _bind$11 = _bind$10.len;
  const _bind$12 = _bind$10.buf;
  let _tmp$4 = 0;
  while (true) {
    const i = _tmp$4;
    if (i < _bind$11) {
      const cyc = _bind$12[i];
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
      }
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 91);
      const _bind$13 = cyc.len;
      const _bind$14 = cyc.buf;
      let _tmp$5 = 0;
      while (true) {
        const j = _tmp$5;
        if (j < _bind$13) {
          const cn = _bind$14[j];
          if (j > 0) {
            _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
          }
          _M0FP27zsy222113gdsii__bridge16write__json__str(sb, cn);
          _tmp$5 = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 93);
      _tmp$4 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$12 = "]},\"cells\":[";
  sb.val = `${sb.val}${_p$12}`;
  const _bind$13 = lib.cells;
  const _bind$14 = _bind$13.len;
  const _bind$15 = _bind$13.buf;
  let _tmp$5 = 0;
  while (true) {
    const i = _tmp$5;
    if (i < _bind$14) {
      const cell = _bind$15[i];
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
      }
      const _p$13 = "{\"name\":";
      sb.val = `${sb.val}${_p$13}`;
      _M0FP27zsy222113gdsii__bridge16write__json__str(sb, cell.name);
      const _p$14 = ",\"elements\":[";
      sb.val = `${sb.val}${_p$14}`;
      const _bind$16 = cell.elements;
      const _bind$17 = _bind$16.len;
      const _bind$18 = _bind$16.buf;
      let _tmp$6 = 0;
      while (true) {
        const j = _tmp$6;
        if (j < _bind$17) {
          const el = _bind$18[j];
          if (j > 0) {
            _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
          }
          _M0FP27zsy222113gdsii__bridge20write__element__json(sb, el);
          _tmp$6 = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$15 = "]}";
      sb.val = `${sb.val}${_p$15}`;
      _tmp$5 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$13 = "],\"audit\":";
  sb.val = `${sb.val}${_p$13}`;
  _M0FP27zsy222113gdsii__bridge18write__audit__json(sb, audit);
  _M0IPB13StringBuilderPB6Logger11write__char(sb, 125);
}
function _M0FP27zsy222113gdsii__bridge13json__str__or(obj, key, def) {
  _L: {
    const _bind = _M0MPB3Map3getGsRPC14json4JsonE(obj, key);
    if (_bind === undefined) {
      break _L;
    } else {
      const _Some = _bind;
      const _x = _Some;
      if (_x.$tag === 4) {
        const _String = _x;
        return _String._0;
      } else {
        break _L;
      }
    }
  }
  return def;
}
function _M0FP27zsy222113gdsii__bridge13json__int__or(obj, key, def) {
  _L: {
    const _bind = _M0MPB3Map3getGsRPC14json4JsonE(obj, key);
    if (_bind === undefined) {
      break _L;
    } else {
      const _Some = _bind;
      const _x = _Some;
      if (_x.$tag === 3) {
        const _Number = _x;
        const _n = _Number._0;
        return _M0MPC16double6Double7to__int(_n);
      } else {
        break _L;
      }
    }
  }
  return def;
}
function _M0FP27zsy222113gdsii__bridge14json__opt__int(obj, key) {
  _L: {
    const _bind = _M0MPB3Map3getGsRPC14json4JsonE(obj, key);
    if (_bind === undefined) {
      break _L;
    } else {
      const _Some = _bind;
      const _x = _Some;
      if (_x.$tag === 3) {
        const _Number = _x;
        const _n = _Number._0;
        return _M0MPC16double6Double7to__int(_n);
      } else {
        break _L;
      }
    }
  }
  return undefined;
}
function _M0FP27zsy222113gdsii__bridge16json__double__or(obj, key, def) {
  _L: {
    const _bind = _M0MPB3Map3getGsRPC14json4JsonE(obj, key);
    if (_bind === undefined) {
      break _L;
    } else {
      const _Some = _bind;
      const _x = _Some;
      if (_x.$tag === 3) {
        const _Number = _x;
        return _Number._0;
      } else {
        break _L;
      }
    }
  }
  return def;
}
function _M0FP27zsy222113gdsii__bridge17json__opt__double(obj, key) {
  _L: {
    const _bind = _M0MPB3Map3getGsRPC14json4JsonE(obj, key);
    if (_bind === undefined) {
      break _L;
    } else {
      const _Some = _bind;
      const _x = _Some;
      if (_x.$tag === 3) {
        const _Number = _x;
        const _n = _Number._0;
        return new _M0DTPC16option6OptionGdE4Some(_n);
      } else {
        break _L;
      }
    }
  }
  return _M0DTPC16option6OptionGdE4None__;
}
function _M0FP27zsy222113gdsii__bridge14json__bool__or(obj, key, def) {
  _L: {
    const _bind = _M0MPB3Map3getGsRPC14json4JsonE(obj, key);
    if (_bind === undefined) {
      break _L;
    } else {
      const _Some = _bind;
      const _x = _Some;
      switch (_x.$tag) {
        case 1: {
          return true;
        }
        case 2: {
          return false;
        }
        default: {
          break _L;
        }
      }
    }
  }
  return def;
}
function _M0FP27zsy222113gdsii__bridge18parse__point__json(j) {
  if (j.$tag === 5) {
    const _Array = j;
    const _arr = _Array._0;
    if (_arr.len >= 2) {
      if (0 >= _arr.len) {
        $panic();
      }
      const _bind = _arr.buf[0];
      let x;
      if (_bind.$tag === 3) {
        const _Number = _bind;
        const _n = _Number._0;
        x = _M0MPC16double6Double7to__int(_n);
      } else {
        x = 0;
      }
      if (1 >= _arr.len) {
        $panic();
      }
      const _bind$2 = _arr.buf[1];
      let y;
      if (_bind$2.$tag === 3) {
        const _Number = _bind$2;
        const _n = _Number._0;
        y = _M0MPC16double6Double7to__int(_n);
      } else {
        y = 0;
      }
      return _M0MP27ZSY22215gdsii5Point3new(x, y);
    } else {
      return _M0MP27ZSY22215gdsii5Point3new(0, 0);
    }
  } else {
    return _M0MP27ZSY22215gdsii5Point3new(0, 0);
  }
}
function _M0FP27zsy222113gdsii__bridge19parse__points__json(obj, key) {
  const out = new _M0TPB5ArrayGRP27ZSY22215gdsii5PointE([], 0);
  const _bind = _M0MPB3Map3getGsRPC14json4JsonE(obj, key);
  if (_bind === undefined) {
  } else {
    const _Some = _bind;
    const _x = _Some;
    if (_x.$tag === 5) {
      const _Array = _x;
      const _arr = _Array._0;
      const _bind$2 = _arr.len;
      const _bind$3 = _arr.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$2) {
          const item = _bind$3[_];
          _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(out, _M0FP27zsy222113gdsii__bridge18parse__point__json(item));
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    }
  }
  return out;
}
function _M0FP27zsy222113gdsii__bridge18parse__props__json(obj) {
  const out = new _M0TPB5ArrayGRP27ZSY22215gdsii8PropertyE([], 0);
  const _bind = _M0MPB3Map3getGsRPC14json4JsonE(obj, "properties");
  if (_bind === undefined) {
  } else {
    const _Some = _bind;
    const _x = _Some;
    if (_x.$tag === 5) {
      const _Array = _x;
      const _arr = _Array._0;
      const _bind$2 = _arr.len;
      const _bind$3 = _arr.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$2) {
          const item = _bind$3[_];
          if (item.$tag === 6) {
            const _Object = item;
            const _po = _Object._0;
            const attr = _M0FP27zsy222113gdsii__bridge13json__int__or(_po, "attr", 1);
            const val = _M0FP27zsy222113gdsii__bridge13json__str__or(_po, "value", "");
            _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(out, _M0MP27ZSY22215gdsii8Property3new(attr, val));
          }
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    }
  }
  return out;
}
function _M0FP27zsy222113gdsii__bridge19parse__strans__json(obj) {
  _L: {
    const _bind = _M0MPB3Map3getGsRPC14json4JsonE(obj, "strans");
    if (_bind === undefined) {
      break _L;
    } else {
      const _Some = _bind;
      const _x = _Some;
      if (_x.$tag === 6) {
        const _Object = _x;
        const _so = _Object._0;
        return _M0MP27ZSY22215gdsii6Strans11new_2einner(_M0FP27zsy222113gdsii__bridge14json__bool__or(_so, "reflection_x", false), _M0FP27zsy222113gdsii__bridge14json__bool__or(_so, "abs_mag", false), _M0FP27zsy222113gdsii__bridge14json__bool__or(_so, "abs_angle", false));
      } else {
        break _L;
      }
    }
  }
  return undefined;
}
function _M0FP27zsy222113gdsii__bridge26parse__library__from__json(j) {
  if (j.$tag === 6) {
    const _Object = j;
    const _root = _Object._0;
    const name = _M0FP27zsy222113gdsii__bridge13json__str__or(_root, "name", "LIB");
    const version = _M0FP27zsy222113gdsii__bridge13json__int__or(_root, "version", 600);
    const uu = _M0FP27zsy222113gdsii__bridge16json__double__or(_root, "user_unit_per_dbu", 0.001);
    const m = _M0FP27zsy222113gdsii__bridge16json__double__or(_root, "meters_per_dbu", 1e-009);
    const cells = new _M0TPB5ArrayGRP27ZSY22215gdsii7GdsCellE([], 0);
    const _bind = _M0MPB3Map3getGsRPC14json4JsonE(_root, "cells");
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _x = _Some;
      if (_x.$tag === 5) {
        const _Array = _x;
        const _cell_arr = _Array._0;
        const _bind$2 = _cell_arr.len;
        const _bind$3 = _cell_arr.buf;
        let _tmp = 0;
        while (true) {
          const _ = _tmp;
          if (_ < _bind$2) {
            const cj = _bind$3[_];
            _L: {
              if (cj.$tag === 6) {
                const _Object$2 = cj;
                const _co = _Object$2._0;
                const cname = _M0FP27zsy222113gdsii__bridge13json__str__or(_co, "name", "CELL");
                const elems = new _M0TPB5ArrayGRP27ZSY22215gdsii10GdsElementE([], 0);
                const _bind$4 = _M0MPB3Map3getGsRPC14json4JsonE(_co, "elements");
                if (_bind$4 === undefined) {
                } else {
                  const _Some$2 = _bind$4;
                  const _x$2 = _Some$2;
                  if (_x$2.$tag === 5) {
                    const _Array$2 = _x$2;
                    const _earr = _Array$2._0;
                    const _bind$5 = _earr.len;
                    const _bind$6 = _earr.buf;
                    let _tmp$2 = 0;
                    while (true) {
                      const _$2 = _tmp$2;
                      if (_$2 < _bind$5) {
                        const ej = _bind$6[_$2];
                        _L$2: {
                          if (ej.$tag === 6) {
                            const _Object$3 = ej;
                            const _eo = _Object$3._0;
                            const kind = _M0FP27zsy222113gdsii__bridge13json__str__or(_eo, "kind", "");
                            const props = _M0FP27zsy222113gdsii__bridge18parse__props__json(_eo);
                            switch (kind) {
                              case "boundary": {
                                _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(elems, new _M0DTP27ZSY22215gdsii10GdsElement8Boundary(_M0MP27ZSY22215gdsii8Boundary3new(_M0FP27zsy222113gdsii__bridge13json__int__or(_eo, "layer", 0), _M0FP27zsy222113gdsii__bridge13json__int__or(_eo, "datatype", 0), _M0FP27zsy222113gdsii__bridge19parse__points__json(_eo, "points"), _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, props)));
                                break;
                              }
                              case "path": {
                                _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(elems, new _M0DTP27ZSY22215gdsii10GdsElement4Path(_M0MP27ZSY22215gdsii4Path3new(_M0FP27zsy222113gdsii__bridge13json__int__or(_eo, "layer", 0), _M0FP27zsy222113gdsii__bridge13json__int__or(_eo, "datatype", 0), _M0FP27zsy222113gdsii__bridge19parse__points__json(_eo, "points"), _M0FP27zsy222113gdsii__bridge13json__int__or(_eo, "width", 0), _M0FP27zsy222113gdsii__bridge13json__int__or(_eo, "path_type", 0), new _M0DTPC16option6OptionGOiE4Some(_M0FP27zsy222113gdsii__bridge14json__opt__int(_eo, "bgn_extn")), new _M0DTPC16option6OptionGOiE4Some(_M0FP27zsy222113gdsii__bridge14json__opt__int(_eo, "end_extn")), _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, props)));
                                break;
                              }
                              case "sref": {
                                const _bind$7 = _M0MPB3Map3getGsRPC14json4JsonE(_eo, "origin");
                                let orig;
                                if (_bind$7 === undefined) {
                                  orig = _M0MP27ZSY22215gdsii5Point3new(0, 0);
                                } else {
                                  const _Some$3 = _bind$7;
                                  const _pj = _Some$3;
                                  orig = _M0FP27zsy222113gdsii__bridge18parse__point__json(_pj);
                                }
                                _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(elems, new _M0DTP27ZSY22215gdsii10GdsElement4Sref(_M0MP27ZSY22215gdsii4Sref3new(_M0FP27zsy222113gdsii__bridge13json__str__or(_eo, "sname", ""), orig, new _M0DTPC16option6OptionGORP27ZSY22215gdsii6StransE4Some(_M0FP27zsy222113gdsii__bridge19parse__strans__json(_eo)), _M0FP27zsy222113gdsii__bridge17json__opt__double(_eo, "mag"), _M0FP27zsy222113gdsii__bridge17json__opt__double(_eo, "angle"), _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, props)));
                                break;
                              }
                              case "aref": {
                                const _bind$8 = _M0MPB3Map3getGsRPC14json4JsonE(_eo, "origin");
                                let orig$2;
                                if (_bind$8 === undefined) {
                                  orig$2 = _M0MP27ZSY22215gdsii5Point3new(0, 0);
                                } else {
                                  const _Some$3 = _bind$8;
                                  const _pj = _Some$3;
                                  orig$2 = _M0FP27zsy222113gdsii__bridge18parse__point__json(_pj);
                                }
                                const _bind$9 = _M0MPB3Map3getGsRPC14json4JsonE(_eo, "col_end");
                                let ce;
                                if (_bind$9 === undefined) {
                                  ce = orig$2;
                                } else {
                                  const _Some$3 = _bind$9;
                                  const _pj = _Some$3;
                                  ce = _M0FP27zsy222113gdsii__bridge18parse__point__json(_pj);
                                }
                                const _bind$10 = _M0MPB3Map3getGsRPC14json4JsonE(_eo, "row_end");
                                let re;
                                if (_bind$10 === undefined) {
                                  re = orig$2;
                                } else {
                                  const _Some$3 = _bind$10;
                                  const _pj = _Some$3;
                                  re = _M0FP27zsy222113gdsii__bridge18parse__point__json(_pj);
                                }
                                _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(elems, new _M0DTP27ZSY22215gdsii10GdsElement4Aref(_M0MP27ZSY22215gdsii4Aref3new(_M0FP27zsy222113gdsii__bridge13json__str__or(_eo, "sname", ""), _M0FP27zsy222113gdsii__bridge13json__int__or(_eo, "cols", 1), _M0FP27zsy222113gdsii__bridge13json__int__or(_eo, "rows", 1), orig$2, ce, re, new _M0DTPC16option6OptionGORP27ZSY22215gdsii6StransE4Some(_M0FP27zsy222113gdsii__bridge19parse__strans__json(_eo)), _M0FP27zsy222113gdsii__bridge17json__opt__double(_eo, "mag"), _M0FP27zsy222113gdsii__bridge17json__opt__double(_eo, "angle"), _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, props)));
                                break;
                              }
                              case "text": {
                                const _bind$11 = _M0MPB3Map3getGsRPC14json4JsonE(_eo, "origin");
                                let orig$3;
                                if (_bind$11 === undefined) {
                                  orig$3 = _M0MP27ZSY22215gdsii5Point3new(0, 0);
                                } else {
                                  const _Some$3 = _bind$11;
                                  const _pj = _Some$3;
                                  orig$3 = _M0FP27zsy222113gdsii__bridge18parse__point__json(_pj);
                                }
                                let pres;
                                _L$3: {
                                  _L$4: {
                                    const _bind$12 = _M0MPB3Map3getGsRPC14json4JsonE(_eo, "presentation");
                                    if (_bind$12 === undefined) {
                                      break _L$4;
                                    } else {
                                      const _Some$3 = _bind$12;
                                      const _x$3 = _Some$3;
                                      if (_x$3.$tag === 6) {
                                        const _Object$4 = _x$3;
                                        const _po = _Object$4._0;
                                        pres = _M0MP27ZSY22215gdsii16TextPresentation10from__bits((_M0FP27zsy222113gdsii__bridge13json__int__or(_po, "font", 0) & 3) << 4 | (_M0FP27zsy222113gdsii__bridge13json__int__or(_po, "vertical", 0) & 3) << 2 | _M0FP27zsy222113gdsii__bridge13json__int__or(_po, "horizontal", 0) & 3);
                                      } else {
                                        break _L$4;
                                      }
                                    }
                                    break _L$3;
                                  }
                                  pres = undefined;
                                }
                                _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(elems, new _M0DTP27ZSY22215gdsii10GdsElement4Text(_M0MP27ZSY22215gdsii4Text3new(_M0FP27zsy222113gdsii__bridge13json__int__or(_eo, "layer", 0), _M0FP27zsy222113gdsii__bridge13json__int__or(_eo, "texttype", 0), orig$3, _M0FP27zsy222113gdsii__bridge13json__str__or(_eo, "text", ""), new _M0DTPC16option6OptionGORP27ZSY22215gdsii16TextPresentationE4Some(pres), _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, new _M0DTPC16option6OptionGORP27ZSY22215gdsii6StransE4Some(_M0FP27zsy222113gdsii__bridge19parse__strans__json(_eo)), _M0FP27zsy222113gdsii__bridge17json__opt__double(_eo, "mag"), _M0FP27zsy222113gdsii__bridge17json__opt__double(_eo, "angle"), _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, props)));
                                break;
                              }
                              case "box": {
                                _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(elems, new _M0DTP27ZSY22215gdsii10GdsElement3Box(_M0MP27ZSY22215gdsii3Box3new(_M0FP27zsy222113gdsii__bridge13json__int__or(_eo, "layer", 0), _M0FP27zsy222113gdsii__bridge13json__int__or(_eo, "boxtype", 0), _M0FP27zsy222113gdsii__bridge19parse__points__json(_eo, "points"), _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, props)));
                                break;
                              }
                              case "node": {
                                _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(elems, new _M0DTP27ZSY22215gdsii10GdsElement4Node(_M0MP27ZSY22215gdsii4Node3new(_M0FP27zsy222113gdsii__bridge13json__int__or(_eo, "layer", 0), _M0FP27zsy222113gdsii__bridge13json__int__or(_eo, "nodetype", 0), _M0FP27zsy222113gdsii__bridge19parse__points__json(_eo, "points"), _M0DTPC16option6OptionGOiE4None__, _M0DTPC16option6OptionGOiE4None__, props)));
                                break;
                              }
                            }
                          } else {
                            break _L$2;
                          }
                          break _L$2;
                        }
                        _tmp$2 = _$2 + 1 | 0;
                        continue;
                      } else {
                        break;
                      }
                    }
                  }
                }
                _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(cells, _M0MP27ZSY22215gdsii7GdsCell3new(cname, elems, undefined, undefined));
              } else {
                break _L;
              }
              break _L;
            }
            _tmp = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      }
    }
    return new _M0DTPC16result6ResultGRP27ZSY22215gdsii10GdsLibraryRP27ZSY22215gdsii8GdsErrorE2Ok(_M0MP27ZSY22215gdsii10GdsLibrary3new(name, version, new _M0DTPC16option6OptionGdE4Some(uu), new _M0DTPC16option6OptionGdE4Some(m), undefined, undefined, undefined, undefined, _M0DTPC16option6OptionGOsE4None__, _M0DTPC16option6OptionGOiE4None__, cells));
  } else {
    return new _M0DTPC16result6ResultGRP27ZSY22215gdsii10GdsLibraryRP27ZSY22215gdsii8GdsErrorE3Err(new _M0DTPC15error5Error44ZSY2221_2fgdsii_2eGdsError_2eInvalidGeometry("JSON root must be an object"));
  }
}
function _M0FP27zsy222113gdsii__bridge16write__drc__json(sb, rep) {
  const _p = "{\"cell_name\":";
  sb.val = `${sb.val}${_p}`;
  _M0FP27zsy222113gdsii__bridge16write__json__str(sb, rep.cell_name);
  const _p$2 = ",\"rules_checked\":";
  sb.val = `${sb.val}${_p$2}`;
  const _p$3 = _M0MPC13int3Int18to__string_2einner(rep.rules_checked, 10);
  sb.val = `${sb.val}${_p$3}`;
  const _p$4 = ",\"violation_count\":";
  sb.val = `${sb.val}${_p$4}`;
  const _p$5 = _M0MPC13int3Int18to__string_2einner(rep.violation_count, 10);
  sb.val = `${sb.val}${_p$5}`;
  const _p$6 = ",\"violations\":[";
  sb.val = `${sb.val}${_p$6}`;
  const _bind = rep.violations;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind$2) {
      const v = _bind$3[i];
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
      }
      const _p$7 = "{\"rule_name\":";
      sb.val = `${sb.val}${_p$7}`;
      _M0FP27zsy222113gdsii__bridge16write__json__str(sb, v.rule_name);
      const _p$8 = ",\"kind\":";
      sb.val = `${sb.val}${_p$8}`;
      const _bind$4 = v.kind;
      let kind_s;
      switch (_bind$4) {
        case 0: {
          kind_s = "min_width";
          break;
        }
        case 1: {
          kind_s = "min_spacing";
          break;
        }
        default: {
          kind_s = "enclosure";
        }
      }
      _M0FP27zsy222113gdsii__bridge16write__json__str(sb, kind_s);
      const _p$9 = ",\"layer\":";
      sb.val = `${sb.val}${_p$9}`;
      const _p$10 = _M0MPC13int3Int18to__string_2einner(v.layer, 10);
      sb.val = `${sb.val}${_p$10}`;
      const _p$11 = ",\"datatype\":";
      sb.val = `${sb.val}${_p$11}`;
      const _p$12 = _M0MPC13int3Int18to__string_2einner(v.datatype, 10);
      sb.val = `${sb.val}${_p$12}`;
      const _p$13 = ",\"measured_dbu\":";
      sb.val = `${sb.val}${_p$13}`;
      const _p$14 = String(v.measured_dbu);
      sb.val = `${sb.val}${_p$14}`;
      const _p$15 = ",\"threshold_dbu\":";
      sb.val = `${sb.val}${_p$15}`;
      const _p$16 = _M0MPC13int3Int18to__string_2einner(v.threshold_dbu, 10);
      sb.val = `${sb.val}${_p$16}`;
      const _p$17 = ",\"bbox\":";
      sb.val = `${sb.val}${_p$17}`;
      _M0FP27zsy222113gdsii__bridge17write__bbox__json(sb, v.bbox);
      const _p$18 = ",\"poly_indices\":[";
      sb.val = `${sb.val}${_p$18}`;
      const _bind$5 = v.poly_indices;
      const _bind$6 = _bind$5.len;
      const _bind$7 = _bind$5.buf;
      let _tmp$2 = 0;
      while (true) {
        const j = _tmp$2;
        if (j < _bind$6) {
          const pidx = _bind$7[j];
          if (j > 0) {
            _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
          }
          const _p$19 = _M0MPC13int3Int18to__string_2einner(pidx, 10);
          sb.val = `${sb.val}${_p$19}`;
          _tmp$2 = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$19 = "],\"message\":";
      sb.val = `${sb.val}${_p$19}`;
      _M0FP27zsy222113gdsii__bridge16write__json__str(sb, v.message);
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 125);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$7 = "]}";
  sb.val = `${sb.val}${_p$7}`;
}
function _M0FP27zsy222113gdsii__bridge27write__real8__inspect__json(sb, info) {
  const _p = "{\"hex\":";
  sb.val = `${sb.val}${_p}`;
  _M0FP27zsy222113gdsii__bridge16write__json__str(sb, info.hex);
  const _p$2 = ",\"sign\":";
  sb.val = `${sb.val}${_p$2}`;
  const _p$3 = _M0MPC13int3Int18to__string_2einner(info.sign, 10);
  sb.val = `${sb.val}${_p$3}`;
  const _p$4 = ",\"exp_ibm\":";
  sb.val = `${sb.val}${_p$4}`;
  const _p$5 = _M0MPC13int3Int18to__string_2einner(info.exp_ibm, 10);
  sb.val = `${sb.val}${_p$5}`;
  const _p$6 = ",\"exp_unbiased\":";
  sb.val = `${sb.val}${_p$6}`;
  const _p$7 = _M0MPC13int3Int18to__string_2einner(info.exp_unbiased, 10);
  sb.val = `${sb.val}${_p$7}`;
  const _p$8 = ",\"mantissa_hex\":";
  sb.val = `${sb.val}${_p$8}`;
  _M0FP27zsy222113gdsii__bridge16write__json__str(sb, info.mantissa_hex);
  const _p$9 = ",\"value\":";
  sb.val = `${sb.val}${_p$9}`;
  const _p$10 = String(info.value);
  sb.val = `${sb.val}${_p$10}`;
  _M0IPB13StringBuilderPB6Logger11write__char(sb, 125);
}
function _M0FP27zsy222113gdsii__bridge25write__units__real8__json(sb, raw) {
  const n = raw.length;
  let pos = 0;
  let seen_endlib = false;
  while (true) {
    if ((pos + 4 | 0) <= n) {
      const _tmp = pos;
      const _tmp$2 = (_tmp >>> 0 < raw.length ? raw[_tmp] : $oob()) << 8;
      const _tmp$3 = pos + 1 | 0;
      const rec_len = _tmp$2 | (_tmp$3 >>> 0 < raw.length ? raw[_tmp$3] : $oob());
      if (rec_len === 0 && seen_endlib) {
        pos = pos + 2 | 0;
        continue;
      }
      if (rec_len < 4 || ((rec_len % 2 | 0) !== 0 || (pos + rec_len | 0) > n)) {
        break;
      }
      const _tmp$4 = pos + 2 | 0;
      const rt = _tmp$4 >>> 0 < raw.length ? raw[_tmp$4] : $oob();
      const _tmp$5 = pos + 3 | 0;
      const dt = _tmp$5 >>> 0 < raw.length ? raw[_tmp$5] : $oob();
      if (rt === 3 && (dt === 5 && rec_len === 20)) {
        let r1;
        let _try_err;
        _L: {
          _L$2: {
            const _bind = pos + 4 | 0;
            const _bind$2 = pos + 12 | 0;
            const _bind$3 = raw.length;
            const _bind$4 = _bind < 0 ? 0 : _bind > _bind$3 ? _bind$3 : _bind;
            const _bind$5 = _bind$2 < 0 ? 0 : _bind$2 > _bind$3 ? _bind$3 : _bind$2;
            const _bind$6 = _M0FP27ZSY22215gdsii21inspect__real8__bytes(new _M0TPC15bytes9BytesView(raw, _bind$4, _bind$5 > _bind$4 ? _bind$5 : _bind$4));
            let _tmp$6;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp$6 = _ok._0;
            } else {
              const _err = _bind$6;
              _try_err = _err._0;
              break _L$2;
            }
            r1 = new _M0DTPB6ResultGRP27ZSY22215gdsii12Real8InspectRP27ZSY22215gdsii8GdsErrorE2Ok(_tmp$6);
            break _L;
          }
          r1 = new _M0DTPB6ResultGRP27ZSY22215gdsii12Real8InspectRP27ZSY22215gdsii8GdsErrorE3Err(_try_err);
        }
        let r2;
        let _try_err$2;
        _L$2: {
          _L$3: {
            const _bind = pos + 12 | 0;
            const _bind$2 = pos + 20 | 0;
            const _bind$3 = raw.length;
            const _bind$4 = _bind < 0 ? 0 : _bind > _bind$3 ? _bind$3 : _bind;
            const _bind$5 = _bind$2 < 0 ? 0 : _bind$2 > _bind$3 ? _bind$3 : _bind$2;
            const _bind$6 = _M0FP27ZSY22215gdsii21inspect__real8__bytes(new _M0TPC15bytes9BytesView(raw, _bind$4, _bind$5 > _bind$4 ? _bind$5 : _bind$4));
            let _tmp$6;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp$6 = _ok._0;
            } else {
              const _err = _bind$6;
              _try_err$2 = _err._0;
              break _L$3;
            }
            r2 = new _M0DTPB6ResultGRP27ZSY22215gdsii12Real8InspectRP27ZSY22215gdsii8GdsErrorE2Ok(_tmp$6);
            break _L$2;
          }
          r2 = new _M0DTPB6ResultGRP27ZSY22215gdsii12Real8InspectRP27ZSY22215gdsii8GdsErrorE3Err(_try_err$2);
        }
        if (r1.$tag === 1) {
          const _Ok = r1;
          const _u1 = _Ok._0;
          if (r2.$tag === 1) {
            const _Ok$2 = r2;
            const _u2 = _Ok$2._0;
            const _p = "{\"byte_offset\":";
            sb.val = `${sb.val}${_p}`;
            const _p$2 = _M0MPC13int3Int18to__string_2einner(pos, 10);
            sb.val = `${sb.val}${_p$2}`;
            const _p$3 = ",\"user_unit\":";
            sb.val = `${sb.val}${_p$3}`;
            _M0FP27zsy222113gdsii__bridge27write__real8__inspect__json(sb, _u1);
            const _p$4 = ",\"meters_per_dbu\":";
            sb.val = `${sb.val}${_p$4}`;
            _M0FP27zsy222113gdsii__bridge27write__real8__inspect__json(sb, _u2);
            _M0IPB13StringBuilderPB6Logger11write__char(sb, 125);
            return undefined;
          }
        }
      }
      if (rt === 4) {
        seen_endlib = true;
      }
      pos = pos + rec_len | 0;
      continue;
    } else {
      break;
    }
  }
  const _p = "null";
  sb.val = `${sb.val}${_p}`;
}
function _M0FP27zsy222113gdsii__bridge20write__records__json(sb, recs) {
  _M0IPB13StringBuilderPB6Logger11write__char(sb, 91);
  const _bind = recs.len;
  const _bind$2 = recs.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const r = _bind$2[i];
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
      }
      const _p = "{\"index\":";
      sb.val = `${sb.val}${_p}`;
      const _p$2 = _M0MPC13int3Int18to__string_2einner(r.index, 10);
      sb.val = `${sb.val}${_p$2}`;
      const _p$3 = ",\"byte_offset\":";
      sb.val = `${sb.val}${_p$3}`;
      const _p$4 = _M0MPC13int3Int18to__string_2einner(r.byte_offset, 10);
      sb.val = `${sb.val}${_p$4}`;
      const _p$5 = ",\"byte_len\":";
      sb.val = `${sb.val}${_p$5}`;
      const _p$6 = _M0MPC13int3Int18to__string_2einner(r.byte_len, 10);
      sb.val = `${sb.val}${_p$6}`;
      const _p$7 = ",\"record_type\":";
      sb.val = `${sb.val}${_p$7}`;
      _M0FP27zsy222113gdsii__bridge16write__json__str(sb, r.record_type);
      const _p$8 = ",\"data_type\":";
      sb.val = `${sb.val}${_p$8}`;
      _M0FP27zsy222113gdsii__bridge16write__json__str(sb, r.data_type);
      const _p$9 = ",\"summary\":";
      sb.val = `${sb.val}${_p$9}`;
      _M0FP27zsy222113gdsii__bridge16write__json__str(sb, r.summary);
      const _p$10 = ",\"raw_hex\":";
      sb.val = `${sb.val}${_p$10}`;
      _M0FP27zsy222113gdsii__bridge16write__json__str(sb, r.raw_hex);
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 125);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(sb, 93);
}
function _M0FP27zsy222113gdsii__bridge22parse__framed__payload(raw) {
  if (raw.length < 4) {
    return _M0FP27zsy222113gdsii__bridge22parse__framed__payloadN6constrS6920;
  }
  const jlen = (0 >>> 0 < raw.length ? raw[0] : $oob()) << 24 | (1 >>> 0 < raw.length ? raw[1] : $oob()) << 16 | (2 >>> 0 < raw.length ? raw[2] : $oob()) << 8 | (3 >>> 0 < raw.length ? raw[3] : $oob());
  if (jlen < 0 || (4 + jlen | 0) > raw.length) {
    return _M0FP27zsy222113gdsii__bridge22parse__framed__payloadN6constrS6921;
  }
  const _bind = 4 + jlen | 0;
  const _bind$2 = raw.length;
  const _bind$3 = 4 > _bind$2 ? _bind$2 : 4;
  const _bind$4 = _bind < 0 ? 0 : _bind > _bind$2 ? _bind$2 : _bind;
  const opt_txt = _M0FPC28encoding4utf821decode__lossy_2einner(new _M0TPC15bytes9BytesView(raw, _bind$3, _bind$4 > _bind$3 ? _bind$4 : _bind$3), false);
  const gds_arr = _M0MPC15array5Array13Array_2einnerGyE((raw.length - 4 | 0) - jlen | 0);
  let _tmp = 4 + jlen | 0;
  while (true) {
    const i = _tmp;
    if (i < raw.length) {
      _M0MPC15array5Array4pushGyE(gds_arr, i >>> 0 < raw.length ? raw[i] : $oob());
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const gds_raw = _M0MPC15bytes5Bytes11from__array(new _M0TPB9ArrayViewGyE(gds_arr.buf, 0, gds_arr.len));
  let lib_res;
  let _try_err;
  _L: {
    _L$2: {
      const _bind$5 = _M0FP27ZSY22215gdsii13decode__bytes(gds_raw);
      let _tmp$2;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$2 = _ok._0;
      } else {
        const _err = _bind$5;
        _try_err = _err._0;
        break _L$2;
      }
      lib_res = new _M0DTPB6ResultGRP27ZSY22215gdsii10GdsLibraryRP27ZSY22215gdsii8GdsErrorE2Ok(_tmp$2);
      break _L;
    }
    lib_res = new _M0DTPB6ResultGRP27ZSY22215gdsii10GdsLibraryRP27ZSY22215gdsii8GdsErrorE3Err(_try_err);
  }
  if (lib_res.$tag === 0) {
    const _Err = lib_res;
    const _e = _Err._0;
    return new _M0DTPB6ResultGURPB3MapGsRPC14json4JsonERP27ZSY22215gdsii10GdsLibraryEsE3Err(_M0MP27ZSY22215gdsii8GdsError10to__string(_e));
  } else {
    const _Ok = lib_res;
    const _lib = _Ok._0;
    let parsed;
    let _try_err$2;
    _L$2: {
      _L$3: {
        const _bind$5 = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(opt_txt, 0, opt_txt.length), 1024, false, false);
        let _tmp$2;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$2 = _ok._0;
        } else {
          const _err = _bind$5;
          _try_err$2 = _err._0;
          break _L$3;
        }
        parsed = new _M0DTPB6ResultGRPC14json4JsonRPC15error5ErrorE2Ok(_tmp$2);
        break _L$2;
      }
      parsed = new _M0DTPB6ResultGRPC14json4JsonRPC15error5ErrorE3Err(_try_err$2);
    }
    _L$3: {
      if (parsed.$tag === 1) {
        const _Ok$2 = parsed;
        const _x = _Ok$2._0;
        if (_x.$tag === 6) {
          const _Object = _x;
          const _opts = _Object._0;
          return new _M0DTPB6ResultGURPB3MapGsRPC14json4JsonERP27ZSY22215gdsii10GdsLibraryEsE2Ok({ _0: _opts, _1: _lib });
        } else {
          break _L$3;
        }
      } else {
        break _L$3;
      }
    }
    return _M0FP27zsy222113gdsii__bridge22parse__framed__payloadN6constrS6922;
  }
}
function _M0FP27zsy222113gdsii__bridge19parse__layer__pairs(opts) {
  _L: {
    const _bind = _M0MPB3Map3getGsRPC14json4JsonE(opts, "layers");
    if (_bind === undefined) {
      break _L;
    } else {
      const _Some = _bind;
      const _x = _Some;
      if (_x.$tag === 5) {
        const _Array = _x;
        const _larr = _Array._0;
        const keep = new _M0TPB5ArrayGUiiEE([], 0);
        const _bind$2 = _larr.len;
        const _bind$3 = _larr.buf;
        let _tmp = 0;
        while (true) {
          const _ = _tmp;
          if (_ < _bind$2) {
            const item = _bind$3[_];
            if (item.$tag === 5) {
              const _Array$2 = item;
              const _pair = _Array$2._0;
              if (_pair.len >= 2) {
                if (0 >= _pair.len) {
                  $panic();
                }
                const _bind$4 = _pair.buf[0];
                let l;
                if (_bind$4.$tag === 3) {
                  const _Number = _bind$4;
                  const _n = _Number._0;
                  l = _M0MPC16double6Double7to__int(_n);
                } else {
                  l = 0;
                }
                if (1 >= _pair.len) {
                  $panic();
                }
                const _bind$5 = _pair.buf[1];
                let d;
                if (_bind$5.$tag === 3) {
                  const _Number = _bind$5;
                  const _n = _Number._0;
                  d = _M0MPC16double6Double7to__int(_n);
                } else {
                  d = 0;
                }
                _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(keep, { _0: l, _1: d });
              }
            }
            _tmp = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return keep;
      } else {
        break _L;
      }
    }
  }
  return undefined;
}
function _M0FP27zsy222113gdsii__bridge17svg__layer__color(layer) {
  switch (layer) {
    case 1: {
      return "#3B82F6";
    }
    case 2: {
      return "#22C55E";
    }
    case 3: {
      return "#EF4444";
    }
    case 4: {
      return "#14B8A6";
    }
    case 5: {
      return "#F97316";
    }
    case 6: {
      return "#FACC15";
    }
    case 7: {
      return "#38BDF8";
    }
    case 8: {
      return "#A3E635";
    }
    case 9: {
      return "#E879F9";
    }
    default: {
      let palette_buf = ["#60A5FA", "#34D399", "#FB7185", "#FBBF24", "#2DD4BF", "#F472B6"];
      let palette_len = 6;
      const idx = ((layer % 6 | 0) + 6 | 0) % 6 | 0;
      if (idx < 0 || idx >= palette_len) {
        $panic();
      }
      return palette_buf[idx];
    }
  }
}
function _M0FP27zsy222113gdsii__bridge19write__xml__escaped(sb, s) {
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      switch (_decoded_char) {
        case 38: {
          const _p = "&amp;";
          sb.val = `${sb.val}${_p}`;
          break;
        }
        case 60: {
          const _p$2 = "&lt;";
          sb.val = `${sb.val}${_p$2}`;
          break;
        }
        case 62: {
          const _p$3 = "&gt;";
          sb.val = `${sb.val}${_p$3}`;
          break;
        }
        case 34: {
          const _p$4 = "&quot;";
          sb.val = `${sb.val}${_p$4}`;
          break;
        }
        default: {
          _M0IPB13StringBuilderPB6Logger11write__char(sb, _decoded_char);
        }
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP27zsy222113gdsii__bridge16build__flat__svg(flat, theme, keep_set) {
  const polys = new _M0TPB5ArrayGRP27ZSY22215gdsii11FlatPolygonE([], 0);
  let bb = undefined;
  const _bind = flat.polygons;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const p = _bind$3[_];
      let keep;
      if (keep_set === undefined) {
        keep = true;
      } else {
        const _Some = keep_set;
        const _m = _Some;
        keep = _M0MPB3Map8containsGUiiEbE(_m, { _0: p.layer, _1: p.datatype });
      }
      if (keep) {
        _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(polys, p);
        const _bind$4 = _M0MP27ZSY22215gdsii4BBox12from__points(p.points);
        if (_bind$4 === undefined) {
        } else {
          const _Some = _bind$4;
          const _pb = _Some;
          const _bind$5 = bb;
          let _tmp$2;
          if (_bind$5 === undefined) {
            _tmp$2 = _pb;
          } else {
            const _Some$2 = _bind$5;
            const _acc = _Some$2;
            _tmp$2 = _M0MP27ZSY22215gdsii4BBox5union(_acc, _pb);
          }
          bb = _tmp$2;
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const box_val = _M0MPC16option6Option10unwrap__orGRPB5ArrayGRP27ZSY22215gdsii11FlatPolygonEE(bb, _M0MP27ZSY22215gdsii4BBox3new(0, 0, 1000, 1000));
  const raw_w = box_val.max_x - box_val.min_x > 1 ? box_val.max_x - box_val.min_x : 100;
  const raw_h = box_val.max_y - box_val.min_y > 1 ? box_val.max_y - box_val.min_y : 100;
  const pad = 0.06 * (raw_w > raw_h ? raw_w : raw_h);
  const vw = raw_w + 2 * pad;
  const vh = raw_h + 2 * pad;
  const is_light = theme === "light";
  const bg = is_light ? "#FFFFFF" : "#0B0F14";
  const label_fill = is_light ? "#111827" : "#F8FAFC";
  const sw = String(vw * 0.0014);
  const font_sz = String(vw * 0.018);
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(4096);
  const _p = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 ";
  sb.val = `${sb.val}${_p}`;
  const _p$2 = String(vw);
  sb.val = `${sb.val}${_p$2}`;
  _M0IPB13StringBuilderPB6Logger11write__char(sb, 32);
  const _p$3 = String(vh);
  sb.val = `${sb.val}${_p$3}`;
  const _p$4 = "\">\n<rect width=\"100%\" height=\"100%\" fill=\"";
  sb.val = `${sb.val}${_p$4}`;
  sb.val = `${sb.val}${bg}`;
  const _p$5 = "\"/>\n";
  sb.val = `${sb.val}${_p$5}`;
  const _bind$4 = [];
  const grouped = _M0MPB3Map3MapGUiiERPB5ArrayGRP27ZSY22215gdsii11FlatPolygonEE(new _M0TPB9ArrayViewGUUiiERPB5ArrayGRP27ZSY22215gdsii11FlatPolygonEEE(_bind$4, 0, 0), undefined);
  const order = new _M0TPB5ArrayGUiiEE([], 0);
  const _bind$5 = polys.len;
  const _bind$6 = polys.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$5) {
      const p = _bind$6[_];
      const key = { _0: p.layer, _1: p.datatype };
      const _bind$7 = _M0MPB3Map3getGUiiERPB5ArrayGRP27ZSY22215gdsii11FlatPolygonEE(grouped, key);
      if (_bind$7 === undefined) {
        _M0MPB3Map3setGUiiERPB5ArrayGRP27ZSY22215gdsii11FlatPolygonEE(grouped, key, new _M0TPB5ArrayGRP27ZSY22215gdsii11FlatPolygonE([p], 1));
        _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(order, key);
      } else {
        const _Some = _bind$7;
        const _arr = _Some;
        _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(_arr, p);
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array8sort__byGUiiEE(order, (a, b) => a._0 !== b._0 ? $compare_int(a._0, b._0) : $compare_int(a._1, b._1));
  const _bind$7 = order.len;
  const _bind$8 = order.buf;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind$7) {
      const key = _bind$8[_];
      const color = _M0FP27zsy222113gdsii__bridge17svg__layer__color(key._0);
      const _p$6 = "<g id=\"layer-";
      sb.val = `${sb.val}${_p$6}`;
      const _p$7 = _M0MPC13int3Int18to__string_2einner(key._0, 10);
      sb.val = `${sb.val}${_p$7}`;
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 45);
      const _p$8 = _M0MPC13int3Int18to__string_2einner(key._1, 10);
      sb.val = `${sb.val}${_p$8}`;
      const _p$9 = "\" fill=\"";
      sb.val = `${sb.val}${_p$9}`;
      sb.val = `${sb.val}${color}`;
      const _p$10 = "\" fill-opacity=\"0.35\" stroke=\"";
      sb.val = `${sb.val}${_p$10}`;
      sb.val = `${sb.val}${color}`;
      const _p$11 = "\" stroke-width=\"";
      sb.val = `${sb.val}${_p$11}`;
      sb.val = `${sb.val}${sw}`;
      const _p$12 = "\">\n";
      sb.val = `${sb.val}${_p$12}`;
      const _bind$9 = _M0MPC16option6Option10unwrap__orGRPB5ArrayGRP27ZSY22215gdsii11FlatPolygonEE(_M0MPB3Map3getGUiiERPB5ArrayGRP27ZSY22215gdsii11FlatPolygonEE(grouped, key), new _M0TPB5ArrayGRP27ZSY22215gdsii11FlatPolygonE([], 0));
      const _bind$10 = _bind$9.len;
      const _bind$11 = _bind$9.buf;
      let _tmp$4 = 0;
      while (true) {
        const _$2 = _tmp$4;
        if (_$2 < _bind$10) {
          const p = _bind$11[_$2];
          const _p$13 = "<polygon points=\"";
          sb.val = `${sb.val}${_p$13}`;
          const _bind$12 = p.points;
          const _bind$13 = _bind$12.len;
          const _bind$14 = _bind$12.buf;
          let _tmp$5 = 0;
          while (true) {
            const j = _tmp$5;
            if (j < _bind$13) {
              const pt = _bind$14[j];
              if (j > 0) {
                _M0IPB13StringBuilderPB6Logger11write__char(sb, 32);
              }
              const sx = pt.x - box_val.min_x + pad;
              const sy = box_val.max_y - pt.y + pad;
              const _p$14 = String(sx);
              sb.val = `${sb.val}${_p$14}`;
              _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
              const _p$15 = String(sy);
              sb.val = `${sb.val}${_p$15}`;
              _tmp$5 = j + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const _p$14 = "\"/>\n";
          sb.val = `${sb.val}${_p$14}`;
          _tmp$4 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$13 = "</g>\n";
      sb.val = `${sb.val}${_p$13}`;
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const visible_texts = new _M0TPB5ArrayGRP27ZSY22215gdsii8FlatTextE([], 0);
  const _bind$9 = flat.texts;
  const _bind$10 = _bind$9.len;
  const _bind$11 = _bind$9.buf;
  let _tmp$4 = 0;
  while (true) {
    const _ = _tmp$4;
    if (_ < _bind$10) {
      const tx = _bind$11[_];
      let keep;
      if (keep_set === undefined) {
        keep = true;
      } else {
        const _Some = keep_set;
        const _m = _Some;
        keep = _M0MPB3Map8containsGUiiEbE(_m, { _0: tx.layer, _1: tx.texttype }) || _M0MPB3Map8containsGUiiEbE(_m, { _0: tx.layer, _1: 0 });
      }
      if (keep) {
        _M0MPC15array5Array4pushGRP27ZSY22215gdsii16LayerDensityStatE(visible_texts, tx);
      }
      _tmp$4 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (!(visible_texts.len === 0)) {
    const _p$6 = "<g id=\"labels\" fill=\"";
    sb.val = `${sb.val}${_p$6}`;
    sb.val = `${sb.val}${label_fill}`;
    const _p$7 = "\" font-family=\"ui-monospace,Consolas,monospace\" font-size=\"";
    sb.val = `${sb.val}${_p$7}`;
    sb.val = `${sb.val}${font_sz}`;
    const _p$8 = "\" text-anchor=\"middle\" dominant-baseline=\"middle\">\n";
    sb.val = `${sb.val}${_p$8}`;
    const _bind$12 = visible_texts.len;
    const _bind$13 = visible_texts.buf;
    let _tmp$5 = 0;
    while (true) {
      const _ = _tmp$5;
      if (_ < _bind$12) {
        const tx = _bind$13[_];
        const sx = tx.position.x - box_val.min_x + pad;
        const sy = box_val.max_y - tx.position.y + pad;
        const _p$9 = "<text x=\"";
        sb.val = `${sb.val}${_p$9}`;
        const _p$10 = String(sx);
        sb.val = `${sb.val}${_p$10}`;
        const _p$11 = "\" y=\"";
        sb.val = `${sb.val}${_p$11}`;
        const _p$12 = String(sy);
        sb.val = `${sb.val}${_p$12}`;
        const _p$13 = "\">";
        sb.val = `${sb.val}${_p$13}`;
        _M0FP27zsy222113gdsii__bridge19write__xml__escaped(sb, tx.text);
        const _p$14 = "</text>\n";
        sb.val = `${sb.val}${_p$14}`;
        _tmp$5 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$9 = "</g>\n";
    sb.val = `${sb.val}${_p$9}`;
  }
  const _p$6 = "</svg>\n";
  sb.val = `${sb.val}${_p$6}`;
  return sb.val;
}
function _M0FP27zsy222113gdsii__bridge9err__json(msg) {
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "{\"ok\":false,\"error\":";
  sb.val = `${sb.val}${_p}`;
  _M0FP27zsy222113gdsii__bridge16write__json__str(sb, msg);
  _M0IPB13StringBuilderPB6Logger11write__char(sb, 125);
  _M0FP27zsy222113gdsii__bridge13set__out__str(sb.val);
  return 1;
}
function _M0FP27zsy222113gdsii__bridge8run__cmd(cmd, arg0, arg1, arg2) {
  const raw = _M0MPC15bytes5Bytes11from__array(new _M0TPB9ArrayViewGyE(_M0FP27zsy222113gdsii__bridge9in__bytes.buf, 0, _M0FP27zsy222113gdsii__bridge9in__bytes.len));
  switch (cmd) {
    case 1: {
      let lib_res;
      let _try_err;
      _L: {
        _L$2: {
          const _bind = _M0FP27ZSY22215gdsii13decode__bytes(raw);
          let _tmp;
          if (_bind.$tag === 1) {
            const _ok = _bind;
            _tmp = _ok._0;
          } else {
            const _err = _bind;
            _try_err = _err._0;
            break _L$2;
          }
          lib_res = new _M0DTPB6ResultGRP27ZSY22215gdsii10GdsLibraryRP27ZSY22215gdsii8GdsErrorE2Ok(_tmp);
          break _L;
        }
        lib_res = new _M0DTPB6ResultGRP27ZSY22215gdsii10GdsLibraryRP27ZSY22215gdsii8GdsErrorE3Err(_try_err);
      }
      if (lib_res.$tag === 0) {
        const _Err = lib_res;
        const _e = _Err._0;
        return _M0FP27zsy222113gdsii__bridge9err__json(_M0MP27ZSY22215gdsii8GdsError10to__string(_e));
      } else {
        const _Ok = lib_res;
        const _lib = _Ok._0;
        const grid = arg0 > 0 ? arg0 : 5;
        const rep = _M0FP27ZSY22215gdsii20audit__bytes_2einner(raw, grid);
        const sb = _M0MPB13StringBuilder21StringBuilder_2einner(4096);
        _M0FP27zsy222113gdsii__bridge20write__library__json(sb, _lib, rep);
        _M0FP27zsy222113gdsii__bridge13set__out__str(sb.val);
        return 0;
      }
    }
    case 2: {
      let lib_res$2;
      let _try_err$2;
      _L$2: {
        _L$3: {
          const _bind = _M0FP27ZSY22215gdsii13decode__bytes(raw);
          let _tmp;
          if (_bind.$tag === 1) {
            const _ok = _bind;
            _tmp = _ok._0;
          } else {
            const _err = _bind;
            _try_err$2 = _err._0;
            break _L$3;
          }
          lib_res$2 = new _M0DTPB6ResultGRP27ZSY22215gdsii10GdsLibraryRP27ZSY22215gdsii8GdsErrorE2Ok(_tmp);
          break _L$2;
        }
        lib_res$2 = new _M0DTPB6ResultGRP27ZSY22215gdsii10GdsLibraryRP27ZSY22215gdsii8GdsErrorE3Err(_try_err$2);
      }
      if (lib_res$2.$tag === 0) {
        const _Err = lib_res$2;
        const _e = _Err._0;
        return _M0FP27zsy222113gdsii__bridge9err__json(_M0MP27ZSY22215gdsii8GdsError10to__string(_e));
      } else {
        const _Ok = lib_res$2;
        const _lib = _Ok._0;
        if (arg0 < 0 || arg0 >= _lib.cells.len) {
          return _M0FP27zsy222113gdsii__bridge9err__json(`Invalid cell index ${_M0MPC13int3Int18to__string_2einner(arg0, 10)}`);
        }
        const _bind = _lib.cells;
        if (arg0 < 0 || arg0 >= _bind.len) {
          $panic();
        }
        const cname = _bind.buf[arg0].name;
        const opts = _M0MP27ZSY22215gdsii14FlattenOptions3new(arg1, _M0DTPC16option6OptionGORPB5ArrayGUiiEEE4None__, -1, undefined, arg2 !== 0);
        let flat_res;
        let _try_err$3;
        _L$3: {
          _L$4: {
            const _bind$2 = _M0FP27ZSY22215gdsii21flatten__cell_2einner(_lib, cname, opts);
            let _tmp;
            if (_bind$2.$tag === 1) {
              const _ok = _bind$2;
              _tmp = _ok._0;
            } else {
              const _err = _bind$2;
              _try_err$3 = _err._0;
              break _L$4;
            }
            flat_res = new _M0DTPB6ResultGRP27ZSY22215gdsii13FlattenedCellRP27ZSY22215gdsii8GdsErrorE2Ok(_tmp);
            break _L$3;
          }
          flat_res = new _M0DTPB6ResultGRP27ZSY22215gdsii13FlattenedCellRP27ZSY22215gdsii8GdsErrorE3Err(_try_err$3);
        }
        if (flat_res.$tag === 0) {
          const _Err = flat_res;
          const _e = _Err._0;
          return _M0FP27zsy222113gdsii__bridge9err__json(_M0MP27ZSY22215gdsii8GdsError10to__string(_e));
        } else {
          const _Ok$2 = flat_res;
          const _flat = _Ok$2._0;
          const sb = _M0MPB13StringBuilder21StringBuilder_2einner(4096);
          _M0FP27zsy222113gdsii__bridge17write__flat__json(sb, _flat);
          _M0FP27zsy222113gdsii__bridge13set__out__str(sb.val);
          return 0;
        }
      }
    }
    case 3: {
      const txt = _M0FPC28encoding4utf821decode__lossy_2einner(new _M0TPC15bytes9BytesView(raw, 0, raw.length), false);
      let parsed;
      let _try_err$3;
      _L$3: {
        _L$4: {
          const _bind = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(txt, 0, txt.length), 1024, false, false);
          let _tmp;
          if (_bind.$tag === 1) {
            const _ok = _bind;
            _tmp = _ok._0;
          } else {
            const _err = _bind;
            _try_err$3 = _err._0;
            break _L$4;
          }
          parsed = new _M0DTPB6ResultGRPC14json4JsonRPC15error5ErrorE2Ok(_tmp);
          break _L$3;
        }
        parsed = new _M0DTPB6ResultGRPC14json4JsonRPC15error5ErrorE3Err(_try_err$3);
      }
      if (parsed.$tag === 0) {
        return _M0FP27zsy222113gdsii__bridge9err__json("Invalid JSON input");
      } else {
        const _Ok = parsed;
        const _j = _Ok._0;
        let res;
        let _try_err$4;
        _L$4: {
          _L$5: {
            const _bind = _M0FP27zsy222113gdsii__bridge26parse__library__from__json(_j);
            let _tmp;
            if (_bind.$tag === 1) {
              const _ok = _bind;
              _tmp = _ok._0;
            } else {
              const _err = _bind;
              _try_err$4 = _err._0;
              break _L$5;
            }
            const _bind$2 = _M0FP27ZSY22215gdsii15encode__library(_tmp);
            let _tmp$2;
            if (_bind$2.$tag === 1) {
              const _ok = _bind$2;
              _tmp$2 = _ok._0;
            } else {
              const _err = _bind$2;
              _try_err$4 = _err._0;
              break _L$5;
            }
            res = new _M0DTPB6ResultGzRP27ZSY22215gdsii8GdsErrorE2Ok(_tmp$2);
            break _L$4;
          }
          res = new _M0DTPB6ResultGzRP27ZSY22215gdsii8GdsErrorE3Err(_try_err$4);
        }
        if (res.$tag === 0) {
          const _Err = res;
          const _e = _Err._0;
          return _M0FP27zsy222113gdsii__bridge9err__json(_M0MP27ZSY22215gdsii8GdsError10to__string(_e));
        } else {
          const _Ok$2 = res;
          const _gds = _Ok$2._0;
          _M0FP27zsy222113gdsii__bridge15set__out__bytes(_gds);
          return 0;
        }
      }
    }
    case 4: {
      let res;
      let _try_err$4;
      _L$4: {
        _L$5: {
          let _tmp;
          switch (arg0) {
            case 0: {
              const _bind = _M0FP27ZSY22215gdsii15encode__library(_M0FP27ZSY22215gdsii19sample__cmos__nand2());
              if (_bind.$tag === 1) {
                const _ok = _bind;
                _tmp = _ok._0;
              } else {
                const _err = _bind;
                _try_err$4 = _err._0;
                break _L$5;
              }
              break;
            }
            case 1: {
              const _bind$2 = _M0FP27ZSY22215gdsii15encode__library(_M0FP27ZSY22215gdsii17sample__sram__4x4());
              if (_bind$2.$tag === 1) {
                const _ok = _bind$2;
                _tmp = _ok._0;
              } else {
                const _err = _bind$2;
                _try_err$4 = _err._0;
                break _L$5;
              }
              break;
            }
            case 2: {
              const _bind$3 = _M0FP27ZSY22215gdsii22sample__audit__defects();
              if (_bind$3.$tag === 1) {
                const _ok = _bind$3;
                _tmp = _ok._0;
              } else {
                const _err = _bind$3;
                _try_err$4 = _err._0;
                break _L$5;
              }
              break;
            }
            case 3: {
              const _bind$4 = _M0FP27ZSY22215gdsii15encode__library(_M0FP27ZSY22215gdsii24sample__ring__oscillator());
              if (_bind$4.$tag === 1) {
                const _ok = _bind$4;
                _tmp = _ok._0;
              } else {
                const _err = _bind$4;
                _try_err$4 = _err._0;
                break _L$5;
              }
              break;
            }
            default: {
              _try_err$4 = new _M0DTPC15error5Error44ZSY2221_2fgdsii_2eGdsError_2eInvalidGeometry("Unknown sample index");
              break _L$5;
            }
          }
          res = new _M0DTPB6ResultGzRP27ZSY22215gdsii8GdsErrorE2Ok(_tmp);
          break _L$4;
        }
        res = new _M0DTPB6ResultGzRP27ZSY22215gdsii8GdsErrorE3Err(_try_err$4);
      }
      if (res.$tag === 0) {
        const _Err = res;
        const _e = _Err._0;
        return _M0FP27zsy222113gdsii__bridge9err__json(_M0MP27ZSY22215gdsii8GdsError10to__string(_e));
      } else {
        const _Ok = res;
        const _gds = _Ok._0;
        _M0FP27zsy222113gdsii__bridge15set__out__bytes(_gds);
        return 0;
      }
    }
    case 5: {
      const _bind = _M0FP27zsy222113gdsii__bridge22parse__framed__payload(raw);
      if (_bind.$tag === 0) {
        const _Err = _bind;
        const _msg = _Err._0;
        return _M0FP27zsy222113gdsii__bridge9err__json(_msg);
      } else {
        const _Ok = _bind;
        const _x = _Ok._0;
        const _opts = _x._0;
        const _lib = _x._1;
        let working = _lib;
        const _bind$2 = _M0FP27zsy222113gdsii__bridge19parse__layer__pairs(_opts);
        if (_bind$2 === undefined) {
        } else {
          const _Some = _bind$2;
          const _keep = _Some;
          working = _M0FP27ZSY22215gdsii23filter__library__layers(working, _keep);
        }
        const do_flatten = _M0FP27zsy222113gdsii__bridge14json__bool__or(_opts, "flatten", false);
        let _tmp;
        const _p = working.cells;
        if (_p.len === 0) {
          _tmp = "";
        } else {
          const _bind$3 = working.cells;
          if (0 >= _bind$3.len) {
            $panic();
          }
          _tmp = _bind$3.buf[0].name;
        }
        const target_cell = _M0FP27zsy222113gdsii__bridge13json__str__or(_opts, "cell", _tmp);
        let out_res;
        let _try_err$5;
        _L$5: {
          _L$6: {
            let _tmp$2;
            if (do_flatten) {
              const _bind$3 = _M0FP27ZSY22215gdsii21flatten__cell_2einner(working, target_cell, _M0MP27ZSY22215gdsii14FlattenOptions3new(undefined, _M0DTPC16option6OptionGORPB5ArrayGUiiEEE4None__, -1, undefined, _M0FP27zsy222113gdsii__bridge8run__cmdN6constrS7071));
              let flat;
              if (_bind$3.$tag === 1) {
                const _ok = _bind$3;
                flat = _ok._0;
              } else {
                const _err = _bind$3;
                _try_err$5 = _err._0;
                break _L$6;
              }
              const _bind$4 = _M0FP27ZSY22215gdsii15encode__library(_M0FP27ZSY22215gdsii28clip__flattened__to__library(flat, working.user_unit_per_dbu, working.meters_per_dbu, working.name, _M0DTPC16option6OptionGORP27ZSY22215gdsii4BBoxE4None__));
              if (_bind$4.$tag === 1) {
                const _ok = _bind$4;
                _tmp$2 = _ok._0;
              } else {
                const _err = _bind$4;
                _try_err$5 = _err._0;
                break _L$6;
              }
            } else {
              const _bind$3 = _M0FP27ZSY22215gdsii15encode__library(working);
              if (_bind$3.$tag === 1) {
                const _ok = _bind$3;
                _tmp$2 = _ok._0;
              } else {
                const _err = _bind$3;
                _try_err$5 = _err._0;
                break _L$6;
              }
            }
            out_res = new _M0DTPB6ResultGzRP27ZSY22215gdsii8GdsErrorE2Ok(_tmp$2);
            break _L$5;
          }
          out_res = new _M0DTPB6ResultGzRP27ZSY22215gdsii8GdsErrorE3Err(_try_err$5);
        }
        if (out_res.$tag === 0) {
          const _Err = out_res;
          const _e = _Err._0;
          return _M0FP27zsy222113gdsii__bridge9err__json(_M0MP27ZSY22215gdsii8GdsError10to__string(_e));
        } else {
          const _Ok$2 = out_res;
          const _out_gds = _Ok$2._0;
          _M0FP27zsy222113gdsii__bridge15set__out__bytes(_out_gds);
          return 0;
        }
      }
    }
    case 6: {
      const grid = arg0 > 0 ? arg0 : 5;
      const rep = _M0FP27ZSY22215gdsii20audit__bytes_2einner(raw, grid);
      const sb = _M0MPB13StringBuilder21StringBuilder_2einner(1024);
      const _p = "{\"ok\":true,\"audit\":";
      sb.val = `${sb.val}${_p}`;
      _M0FP27zsy222113gdsii__bridge18write__audit__json(sb, rep);
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 125);
      _M0FP27zsy222113gdsii__bridge13set__out__str(sb.val);
      return 0;
    }
    case 7: {
      let lib_res$3;
      let _try_err$5;
      _L$5: {
        _L$6: {
          const _bind$2 = _M0FP27ZSY22215gdsii13decode__bytes(raw);
          let _tmp;
          if (_bind$2.$tag === 1) {
            const _ok = _bind$2;
            _tmp = _ok._0;
          } else {
            const _err = _bind$2;
            _try_err$5 = _err._0;
            break _L$6;
          }
          lib_res$3 = new _M0DTPB6ResultGRP27ZSY22215gdsii10GdsLibraryRP27ZSY22215gdsii8GdsErrorE2Ok(_tmp);
          break _L$5;
        }
        lib_res$3 = new _M0DTPB6ResultGRP27ZSY22215gdsii10GdsLibraryRP27ZSY22215gdsii8GdsErrorE3Err(_try_err$5);
      }
      if (lib_res$3.$tag === 0) {
        const _Err = lib_res$3;
        const _e = _Err._0;
        return _M0FP27zsy222113gdsii__bridge9err__json(_M0MP27ZSY22215gdsii8GdsError10to__string(_e));
      } else {
        const _Ok = lib_res$3;
        const _lib = _Ok._0;
        if (arg0 < 0 || arg0 >= _lib.cells.len) {
          return _M0FP27zsy222113gdsii__bridge9err__json("Invalid cell index");
        }
        const _bind$2 = _lib.cells;
        if (arg0 < 0 || arg0 >= _bind$2.len) {
          $panic();
        }
        const cname = _bind$2.buf[arg0].name;
        const tc = arg1 > 0 ? arg1 : 4;
        const tr = arg2 > 0 ? arg2 : 4;
        let den_res;
        let _try_err$6;
        _L$6: {
          _L$7: {
            const _bind$3 = _M0FP27ZSY22215gdsii24analyze__density_2einner(_lib, cname, tc, tr);
            let _tmp;
            if (_bind$3.$tag === 1) {
              const _ok = _bind$3;
              _tmp = _ok._0;
            } else {
              const _err = _bind$3;
              _try_err$6 = _err._0;
              break _L$7;
            }
            den_res = new _M0DTPB6ResultGRP27ZSY22215gdsii13DensityReportRP27ZSY22215gdsii8GdsErrorE2Ok(_tmp);
            break _L$6;
          }
          den_res = new _M0DTPB6ResultGRP27ZSY22215gdsii13DensityReportRP27ZSY22215gdsii8GdsErrorE3Err(_try_err$6);
        }
        if (den_res.$tag === 0) {
          const _Err = den_res;
          const _e = _Err._0;
          return _M0FP27zsy222113gdsii__bridge9err__json(_M0MP27ZSY22215gdsii8GdsError10to__string(_e));
        } else {
          const _Ok$2 = den_res;
          const _den = _Ok$2._0;
          const sb$2 = _M0MPB13StringBuilder21StringBuilder_2einner(2048);
          const _p$2 = "{\"ok\":true,\"density\":";
          sb$2.val = `${sb$2.val}${_p$2}`;
          _M0FP27zsy222113gdsii__bridge20write__density__json(sb$2, _den);
          _M0IPB13StringBuilderPB6Logger11write__char(sb$2, 125);
          _M0FP27zsy222113gdsii__bridge13set__out__str(sb$2.val);
          return 0;
        }
      }
    }
    case 8: {
      let lib_res$4;
      let _try_err$6;
      _L$6: {
        _L$7: {
          const _bind$2 = _M0FP27ZSY22215gdsii13decode__bytes(raw);
          let _tmp;
          if (_bind$2.$tag === 1) {
            const _ok = _bind$2;
            _tmp = _ok._0;
          } else {
            const _err = _bind$2;
            _try_err$6 = _err._0;
            break _L$7;
          }
          lib_res$4 = new _M0DTPB6ResultGRP27ZSY22215gdsii10GdsLibraryRP27ZSY22215gdsii8GdsErrorE2Ok(_tmp);
          break _L$6;
        }
        lib_res$4 = new _M0DTPB6ResultGRP27ZSY22215gdsii10GdsLibraryRP27ZSY22215gdsii8GdsErrorE3Err(_try_err$6);
      }
      if (lib_res$4.$tag === 0) {
        const _Err = lib_res$4;
        const _e = _Err._0;
        return _M0FP27zsy222113gdsii__bridge9err__json(_M0MP27ZSY22215gdsii8GdsError10to__string(_e));
      } else {
        const _Ok = lib_res$4;
        const _lib = _Ok._0;
        if (arg0 < 0 || arg0 >= _lib.cells.len) {
          return _M0FP27zsy222113gdsii__bridge9err__json("Invalid cell index");
        }
        const _bind$2 = _lib.cells;
        if (arg0 < 0 || arg0 >= _bind$2.len) {
          $panic();
        }
        const cname = _bind$2.buf[arg0].name;
        let drc_res;
        let _try_err$7;
        _L$7: {
          _L$8: {
            const _bind$3 = _M0FP27ZSY22215gdsii10check__drc(_lib, cname, undefined);
            let _tmp;
            if (_bind$3.$tag === 1) {
              const _ok = _bind$3;
              _tmp = _ok._0;
            } else {
              const _err = _bind$3;
              _try_err$7 = _err._0;
              break _L$8;
            }
            drc_res = new _M0DTPB6ResultGRP27ZSY22215gdsii9DrcReportRP27ZSY22215gdsii8GdsErrorE2Ok(_tmp);
            break _L$7;
          }
          drc_res = new _M0DTPB6ResultGRP27ZSY22215gdsii9DrcReportRP27ZSY22215gdsii8GdsErrorE3Err(_try_err$7);
        }
        if (drc_res.$tag === 0) {
          const _Err = drc_res;
          const _e = _Err._0;
          return _M0FP27zsy222113gdsii__bridge9err__json(_M0MP27ZSY22215gdsii8GdsError10to__string(_e));
        } else {
          const _Ok$2 = drc_res;
          const _drc = _Ok$2._0;
          const sb$2 = _M0MPB13StringBuilder21StringBuilder_2einner(2048);
          const _p$2 = "{\"ok\":true,\"drc\":";
          sb$2.val = `${sb$2.val}${_p$2}`;
          _M0FP27zsy222113gdsii__bridge16write__drc__json(sb$2, _drc);
          _M0IPB13StringBuilderPB6Logger11write__char(sb$2, 125);
          _M0FP27zsy222113gdsii__bridge13set__out__str(sb$2.val);
          return 0;
        }
      }
    }
    case 9: {
      const offset = arg0 > 0 ? arg0 : 0;
      const limit = arg1 > 0 ? arg1 : 256;
      const _bind$2 = _M0FP27ZSY22215gdsii24inspect__records_2einner(raw, offset, limit);
      const _total = _bind$2._0;
      const _recs = _bind$2._1;
      const sb$2 = _M0MPB13StringBuilder21StringBuilder_2einner(4096);
      const _p$2 = "{\"ok\":true,\"total_records\":";
      sb$2.val = `${sb$2.val}${_p$2}`;
      const _p$3 = _M0MPC13int3Int18to__string_2einner(_total, 10);
      sb$2.val = `${sb$2.val}${_p$3}`;
      const _p$4 = ",\"byte_length\":";
      sb$2.val = `${sb$2.val}${_p$4}`;
      const _p$5 = _M0MPC13int3Int18to__string_2einner(raw.length, 10);
      sb$2.val = `${sb$2.val}${_p$5}`;
      const _p$6 = ",\"units_real8\":";
      sb$2.val = `${sb$2.val}${_p$6}`;
      _M0FP27zsy222113gdsii__bridge25write__units__real8__json(sb$2, raw);
      const _p$7 = ",\"records\":";
      sb$2.val = `${sb$2.val}${_p$7}`;
      _M0FP27zsy222113gdsii__bridge20write__records__json(sb$2, _recs);
      _M0IPB13StringBuilderPB6Logger11write__char(sb$2, 125);
      _M0FP27zsy222113gdsii__bridge13set__out__str(sb$2.val);
      return 0;
    }
    case 10: {
      const _bind$3 = _M0FP27zsy222113gdsii__bridge22parse__framed__payload(raw);
      if (_bind$3.$tag === 0) {
        const _Err = _bind$3;
        const _msg = _Err._0;
        return _M0FP27zsy222113gdsii__bridge9err__json(_msg);
      } else {
        const _Ok = _bind$3;
        const _x = _Ok._0;
        const _opts = _x._0;
        const _lib = _x._1;
        let _tmp;
        const _p$8 = _lib.cells;
        if (_p$8.len === 0) {
          _tmp = "";
        } else {
          const _bind$4 = _lib.cells;
          if (0 >= _bind$4.len) {
            $panic();
          }
          _tmp = _bind$4.buf[0].name;
        }
        const target_cell = _M0FP27zsy222113gdsii__bridge13json__str__or(_opts, "cell", _tmp);
        const theme = _M0FP27zsy222113gdsii__bridge13json__str__or(_opts, "theme", "dark");
        const _bind$4 = _M0FP27zsy222113gdsii__bridge19parse__layer__pairs(_opts);
        let keep_set;
        if (_bind$4 === undefined) {
          keep_set = undefined;
        } else {
          const _Some = _bind$4;
          const _pairs = _Some;
          const _bind$5 = [];
          const m = _M0MPB3Map3MapGUiiEbE(new _M0TPB9ArrayViewGUUiiEbEE(_bind$5, 0, 0), undefined);
          const _bind$6 = _pairs.len;
          const _bind$7 = _pairs.buf;
          let _tmp$2 = 0;
          while (true) {
            const _ = _tmp$2;
            if (_ < _bind$6) {
              const p = _bind$7[_];
              _M0MPB3Map3setGUiiEbE(m, p, true);
              _tmp$2 = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          keep_set = m;
        }
        let flat_res;
        let _try_err$7;
        _L$7: {
          _L$8: {
            const _bind$5 = _M0FP27ZSY22215gdsii21flatten__cell_2einner(_lib, target_cell, _M0MP27ZSY22215gdsii14FlattenOptions3new(undefined, _M0DTPC16option6OptionGORPB5ArrayGUiiEEE4None__, -1, undefined, _M0FP27zsy222113gdsii__bridge8run__cmdN6constrS7072));
            let _tmp$2;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$2 = _ok._0;
            } else {
              const _err = _bind$5;
              _try_err$7 = _err._0;
              break _L$8;
            }
            flat_res = new _M0DTPB6ResultGRP27ZSY22215gdsii13FlattenedCellRP27ZSY22215gdsii8GdsErrorE2Ok(_tmp$2);
            break _L$7;
          }
          flat_res = new _M0DTPB6ResultGRP27ZSY22215gdsii13FlattenedCellRP27ZSY22215gdsii8GdsErrorE3Err(_try_err$7);
        }
        if (flat_res.$tag === 0) {
          const _Err = flat_res;
          const _e = _Err._0;
          return _M0FP27zsy222113gdsii__bridge9err__json(_M0MP27ZSY22215gdsii8GdsError10to__string(_e));
        } else {
          const _Ok$2 = flat_res;
          const _flat = _Ok$2._0;
          _M0FP27zsy222113gdsii__bridge13set__out__str(_M0FP27zsy222113gdsii__bridge16build__flat__svg(_flat, theme, keep_set));
          return 0;
        }
      }
    }
    default: {
      return _M0FP27zsy222113gdsii__bridge9err__json(`Unknown bridge command ${_M0MPC13int3Int18to__string_2einner(cmd, 10)}`);
    }
  }
}
export { _M0FP27zsy222113gdsii__bridge9reset__in as reset_in, _M0FP27zsy222113gdsii__bridge8push__in as push_in, _M0FP27zsy222113gdsii__bridge8out__len as out_len, _M0FP27zsy222113gdsii__bridge9out__byte as out_byte, _M0FP27zsy222113gdsii__bridge8run__cmd as run_cmd }
