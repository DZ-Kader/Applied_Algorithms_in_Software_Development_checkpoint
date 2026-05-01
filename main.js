// ==========================
// Dijkstra Algorithm
// ==========================
function dijkstra(graph, start) {
    let distances = {};
    let visited = {};
  
    // initialize distances
    for (let node in graph) {
      distances[node] = Infinity;
    }
  
    distances[start] = 0;
  
    while (true) {
      let closestNode = null;
      let smallestDistance = Infinity;
  
      // find node with smallest distance
      for (let node in distances) {
        if (!visited[node] && distances[node] < smallestDistance) {
          smallestDistance = distances[node];
          closestNode = node;
        }
      }
  
      if (closestNode === null) break;
  
      // mark as visited
      visited[closestNode] = true;
  
      // update neighbors
      for (let neighbor in graph[closestNode]) {
        let newDist = distances[closestNode] + graph[closestNode][neighbor];
  
        if (newDist < distances[neighbor]) {
          distances[neighbor] = newDist;
        }
      }
    }
  
    return distances;
  }
  
  
  // ==========================
  // TEST GRAPH
  // ==========================
  const graph = {
    A: { B: 4, C: 2 },
    B: { A: 4, C: 5, D: 10 },
    C: { A: 2, B: 5, D: 3 },
    D: { B: 10, C: 3 }
  };
  
  
  // ==========================
  // TEST
  // ==========================
  let result = dijkstra(graph, "A");
  
  console.log("Shortest distances from A:");
  console.log(result);