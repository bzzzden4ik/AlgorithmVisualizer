# BFS Visualizer 🌐🎨

An interactive web-based tool designed to visualize the step-by-step execution of the Breadth-First Search (BFS) graph algorithm. This project provides a clear, graphical representation of core graph theory concepts and algorithmic logic in real time.

## 🎯 Purpose & Core Value

Graph algorithms can be abstract and difficult to grasp purely through code. This visualizer bridges that gap by offering an intuitive UI. Users can construct custom graphs, trigger the algorithm, and see exactly how a queue-based search expands through nodes to find the shortest path. 

For recruiters and developers alike, this project demonstrates clean DOM manipulation, precise asynchronous timing control in JavaScript, and a solid understanding of data structures.

## ✨ Key Features

* **Interactive Graph Creation:** Add nodes and draw edges dynamically with mouse clicks.
* **Playback Control:** Start, pause, and adjust the visualization speed in real time.
* **Color-Coded Node States:** Clear visual cues distinguishing between *unvisited*, *in-queue*, *currently active*, and *fully processed* nodes.
* **Shortest Path Highlight:** Once the target node is found, the exact shortest path is instantly illuminated.
* **State Reset:** Quickly clear the search path or wipe the entire canvas to start experimenting from scratch.

## 🛠 Tech Stack

Built entirely using a **Vanilla Web** stack to showcase strong core fundamentals and optimization without relying on heavy external frameworks or libraries:

* **HTML5**.
* **CSS3:** Modern layouts (Flexbox) combined with custom keyframe animations for smooth node state transitions (soon).
* **JavaScript (ES6+):** Implementation of the BFS algorithm, custom Queue (FIFO) management, mouse event handling, and rendering logic.

## 🧠 Algorithmic Implementation

The core visualizer relies on a standard BFS implementation using a **Queue** data structure to ensure level-order traversal:
1. The starting node is selected and pushed into the Queue.
2. While the Queue is not empty, the current node is popped.
3. All unvisited neighbors are discovered, marked as "in-queue", and tracked for path reconstruction.
4. The traversal process is paced using asynchronous timing (`setTimeout` / `requestAnimationFrame`) to make the algorithmic steps perfectly visible to the human eye.
