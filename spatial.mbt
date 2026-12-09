///|
priv struct SpatialNode {
  bbox : BBox
  children : Array[(Int32, BBox)]
  leaf : Bool
}

///|
/// Packed index over finite, ordered bounding boxes. Values are caller IDs.
priv struct SpatialIndex {
  nodes : Array[SpatialNode]
}

///|
fn spatial_group_width(length : Int32) -> Int32 {
  let leaves = (length + 7) / 8
  leaves.to_double().sqrt().ceil().to_int() * 8
}

///|
/// Sort-tile-recursive packing. Packing each successive level also distributes
/// long or sparse layouts across both axes.
fn SpatialIndex::new(entries : Array[(Int32, BBox)]) -> SpatialIndex {
  let nodes : Array[SpatialNode] = []
  if entries.is_empty() {
    return { nodes, }
  }
  let mut level = entries.copy()
  let mut leaf = true
  while true {
    level.sort_by(fn(a, b) {
      let x = (a.1.min_x * 0.5 + a.1.max_x * 0.5).compare(
        b.1.min_x * 0.5 + b.1.max_x * 0.5,
      )
      if x == 0 {
        a.0.compare(b.0)
      } else {
        x
      }
    })
    let width = spatial_group_width(level.length())
    let parents : Array[(Int32, BBox)] = []
    for start = 0; start < level.length(); start = start + width {
      let end = if start + width < level.length() {
        start + width
      } else {
        level.length()
      }
      let tile = Array::makei(end - start, fn(i) { level[start + i] })
      tile.sort_by(fn(a, b) {
        let y = (a.1.min_y * 0.5 + a.1.max_y * 0.5).compare(
          b.1.min_y * 0.5 + b.1.max_y * 0.5,
        )
        if y == 0 {
          a.0.compare(b.0)
        } else {
          y
        }
      })
      for offset = 0; offset < tile.length(); offset = offset + 8 {
        let count = if offset + 8 <= tile.length() {
          8
        } else {
          tile.length() - offset
        }
        let children = Array::makei(count, fn(i) { tile[offset + i] })
        let mut bbox = children[0].1
        for i = 1; i < children.length(); i = i + 1 {
          bbox = bbox.union(children[i].1)
        }
        parents.push((nodes.length(), bbox))
        nodes.push({ bbox, children, leaf, })
      }
    }
    if parents.length() == 1 {
      return { nodes, }
    }
    level = parents
    leaf = false
  }
  { nodes, }
}

///|
fn boxes_intersect(a : BBox, b : BBox) -> Bool {
  a.min_x <= b.max_x &&
  a.max_x >= b.min_x &&
  a.min_y <= b.max_y &&
  a.max_y >= b.min_y
}

///|
fn BBox::padded(self : BBox, by : Double) -> BBox {
  BBox::new(self.min_x - by, self.min_y - by, self.max_x + by, self.max_y + by)
}

///|
fn SpatialIndex::query(
  self : SpatialIndex,
  area : BBox,
  pad~ : Double = 0.0,
) -> Array[Int32] {
  let hits : Array[Int32] = []
  if self.nodes.is_empty() {
    return hits
  }
  let root = self.nodes.length() - 1
  let area = if pad > 0.0 { area.padded(pad) } else { area }
  if !boxes_intersect(area, self.nodes[root].bbox) {
    return hits
  }
  let pending = [root]
  while pending.pop() is Some(index) {
    let node = self.nodes[index]
    for child in node.children {
      if boxes_intersect(area, child.1) {
        if node.leaf {
          hits.push(child.0)
        } else {
          pending.push(child.0)
        }
      }
    }
  }
  hits.sort()
  hits
}
