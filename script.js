const MOBILE_MAX_WIDTH = 767;

// ====== MOBILE CONFIGURATION VALUES ======
const mobileConfig = {
  mainBranch: {
    leftOffset: window.innerWidth >= 568 ? 25 : 10,
  },
  node1: {
    aboveNode: window.innerWidth >= 568 ? 50 : 25,
    rightStop: window.innerWidth >= 568 ? 0.5 : 0.75,
  },
  node3: {
    belowNode: window.innerWidth >= 568 ? 15 : 10,
    pastNode: window.innerWidth >= 568 ? 15 : 10,
  },
  node5: {
    belowNode: window.innerWidth >= 568 ? 25 : 15,
  },
  node6: {
    aboveNode: window.innerWidth >= 568 ? 25 : 15,
  },
  node8: {
    belowNode: window.innerWidth >= 568 ? 25 : 15,
  },
  // Animation configuration
  animation: {
    // Main branch animation
    mainStart: window.innerWidth >= 568 ? "top 60%" : "top 60%",
    // Sub-branches animation
    subStart: window.innerWidth >= 568 ? "top 56%" : "top 56%",
    subEnd: window.innerWidth >= 568 ? "top 35%" : "top 35%",
    // Opacity animation
    opacityStart: window.innerWidth >= 568 ? "top 65%" : "top 65%",
    opacityEnd: window.innerWidth >= 568 ? "top 55%" : "top 55%",
  },
};
// ====== END CONFIGURATION ======

if (window.innerWidth <= MOBILE_MAX_WIDTH) {
  gsap.registerPlugin(ScrollTrigger);

  function drawMobileBranches() {
    const svg = document.getElementById("branchSvgMobile");
    const container = document.getElementById("treeGraphMobile");
    const centerNode = document.getElementById("centerNodem");

    if (!svg || !container || !centerNode) return;

    // Clear existing paths
    svg.innerHTML = "";

    // Get positions relative to container
    const containerRect = container.getBoundingClientRect();
    const centerRect = centerNode.getBoundingClientRect();

    // Center point of center node (relative to container)
    const centerX = centerRect.left + centerRect.width / 2 - containerRect.left;
    const centerY = centerRect.top + centerRect.height / 2 - containerRect.top;

    // Calculate left position
    const leftX =
      centerRect.left - containerRect.left - mobileConfig.mainBranch.leftOffset;

    // Get all text nodes and their positions
    const nodeIds = [
      "node1m",
      "node2m",
      "node3m",
      "node4m",
      "node5m",
      "node6m",
      "node7m",
      "node8m",
    ];
    const nodes = {};

    nodeIds.forEach((id) => {
      const element = document.querySelector(`[data-node="${id}"]`);
      if (element) {
        const rect = element.getBoundingClientRect();
        nodes[id] = {
          element: element,
          centerX: rect.left + rect.width / 2 - containerRect.left,
          centerY: rect.top + rect.height / 2 - containerRect.top,
          top: rect.top - containerRect.top,
          bottom: rect.bottom - containerRect.top,
          left: rect.left - containerRect.left,
          right: rect.right - containerRect.left,
        };
      }
    });

    // Create array of branch points for main vertical line (excluding node8)
    const branchPoints = [];

    if (nodes.node1m)
      branchPoints.push({
        y: nodes.node1m.top - mobileConfig.node1.aboveNode,
        id: "node1m",
      });
    if (nodes.node2m)
      branchPoints.push({ y: nodes.node2m.centerY, id: "node2m" });
    if (nodes.node3m)
      branchPoints.push({
        y: nodes.node3m.bottom + mobileConfig.node3.belowNode,
        id: "node3m",
      });
    if (nodes.node4m)
      branchPoints.push({ y: nodes.node4m.centerY, id: "node4m" });
    if (nodes.node5m)
      branchPoints.push({
        y: nodes.node5m.bottom + mobileConfig.node5.belowNode,
        id: "node5m",
      });
    if (nodes.node6m)
      branchPoints.push({
        y: nodes.node6m.top - mobileConfig.node6.aboveNode,
        id: "node6m",
      });
    if (nodes.node7m)
      branchPoints.push({ y: nodes.node7m.centerY, id: "node7m" });

    branchPoints.sort((a, b) => a.y - b.y);

    // Create the main vertical branch path - includes node8 path
    let mainPath = `M ${centerX} ${centerY} L ${leftX} ${centerY} `;

    // Add all branch points
    branchPoints.forEach((point) => {
      mainPath += `L ${leftX} ${point.y} `;
    });

    // Continue to node8: down to 25px below, then right, then up to center
    if (nodes.node8m) {
      const node8DownY = nodes.node8m.bottom + mobileConfig.node8.belowNode;
      mainPath += `L ${leftX} ${node8DownY} `;
      mainPath += `L ${nodes.node8m.centerX} ${node8DownY} `;
      mainPath += `L ${nodes.node8m.centerX} ${nodes.node8m.centerY}`;
    }

    createMobilePathElement(svg, mainPath, null, "branch-main-mobile", false);

    // Node 1
    if (nodes.node1m) {
      const startY = nodes.node1m.top - mobileConfig.node1.aboveNode;
      const distance = nodes.node1m.centerX - leftX;
      const stopX = leftX + distance * mobileConfig.node1.rightStop;
      let path = `M ${leftX} ${startY} L ${stopX} ${startY} L ${stopX} ${nodes.node1m.centerY} L ${nodes.node1m.centerX} ${nodes.node1m.centerY}`;
      createMobilePathElement(
        svg,
        path,
        nodes.node1m.element,
        "branch-node1m",
        false
      );
    }

    // Node 2
    if (nodes.node2m) {
      let path = `M ${leftX} ${nodes.node2m.centerY} L ${nodes.node2m.centerX} ${nodes.node2m.centerY}`;
      createMobilePathElement(
        svg,
        path,
        nodes.node2m.element,
        "branch-node2m",
        false
      );
    }

    // Node 3
    if (nodes.node3m) {
      const startY = nodes.node3m.bottom + mobileConfig.node3.belowNode;
      const rightX = nodes.node3m.right + mobileConfig.node3.pastNode;
      let path = `M ${leftX} ${startY} L ${rightX} ${startY} L ${rightX} ${nodes.node3m.centerY} L ${nodes.node3m.centerX} ${nodes.node3m.centerY}`;
      createMobilePathElement(
        svg,
        path,
        nodes.node3m.element,
        "branch-node3m",
        false
      );
    }

    // Node 4
    if (nodes.node4m) {
      let path = `M ${leftX} ${nodes.node4m.centerY} L ${nodes.node4m.centerX} ${nodes.node4m.centerY}`;
      createMobilePathElement(
        svg,
        path,
        nodes.node4m.element,
        "branch-node4m",
        false
      );
    }

    // Node 5
    if (nodes.node5m) {
      const startY = nodes.node5m.bottom + mobileConfig.node5.belowNode;
      let path = `M ${leftX} ${startY} L ${nodes.node5m.centerX} ${startY} L ${nodes.node5m.centerX} ${nodes.node5m.centerY}`;
      createMobilePathElement(
        svg,
        path,
        nodes.node5m.element,
        "branch-node5m",
        false
      );
    }

    // Node 6
    if (nodes.node6m) {
      const startY = nodes.node6m.top - mobileConfig.node6.aboveNode;
      let path = `M ${leftX} ${startY} L ${nodes.node6m.centerX} ${startY} L ${nodes.node6m.centerX} ${nodes.node6m.centerY}`;
      createMobilePathElement(
        svg,
        path,
        nodes.node6m.element,
        "branch-node6m",
        false
      );
    }

    // Node 7
    if (nodes.node7m) {
      let path = `M ${leftX} ${nodes.node7m.centerY} L ${nodes.node7m.centerX} ${nodes.node7m.centerY}`;
      createMobilePathElement(
        svg,
        path,
        nodes.node7m.element,
        "branch-node7m",
        false
      );
    }

    // Node 8 - NO separate sub-branch, it's part of the main branch now
  }

  // Create SVG path element
  function createMobilePathElement(
    svg,
    pathData,
    targetNode,
    branchId,
    isInverse
  ) {
    const pathElement = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "path"
    );
    pathElement.setAttribute("d", pathData);
    pathElement.setAttribute("class", "branch");
    pathElement.setAttribute("id", branchId);

    if (targetNode) {
      pathElement.setAttribute(
        "data-trigger",
        targetNode.getAttribute("data-node")
      );
    }
    pathElement.setAttribute("data-inverse", isInverse ? "true" : "false");

    svg.appendChild(pathElement);

    // Setup for animation
    const length = pathElement.getTotalLength();
    pathElement.style.strokeDasharray = length;
    pathElement.style.strokeDashoffset = length;

    return pathElement;
  }

  // Animate mobile tree
  function animateMobileTree() {
    const centerNode = document.getElementById("centerNodem");
    const nodeIds = [
      "node1m",
      "node2m",
      "node3m",
      "node4m",
      "node5m",
      "node6m",
      "node7m",
      "node8m",
    ];
    const lastNode = document.querySelector(`[data-node="node8m"]`);

    if (!lastNode) return;

    // Set initial opacity for all nodes (except node8)
    nodeIds.forEach((id) => {
      const node = document.querySelector(`[data-node="${id}"]`);
      if (node && id !== "node8m") {
        gsap.set(node, { opacity: 0.3 });
      }
    });

    // Set node8 to 0.3 as well
    if (lastNode) {
      gsap.set(lastNode, { opacity: 0.3 });
    }

    // Animate main branch - from center-node all the way to node8 center
    const mainBranch = document.querySelector("#branch-main-mobile");
    if (mainBranch) {
      gsap.to(mainBranch, {
        strokeDashoffset: 0,
        scrollTrigger: {
          trigger: centerNode,
          id: "mobile-tree",
          start: mobileConfig.animation.mainStart,
          endTrigger: lastNode,
          end: "end -35%",
          scrub: true,
        },
      });
    }

    // Animate each node branch and opacity (excluding node8)
    nodeIds.forEach((id) => {
      if (id === "node8m") return; // Skip node8, no separate branch

      const node = document.querySelector(`[data-node="${id}"]`);
      const branch = document.querySelector(`#branch-${id}`);

      if (branch && node) {
        // Animate branch from top 56% to top 35%
        gsap.to(branch, {
          strokeDashoffset: 0,
          scrollTrigger: {
            trigger: node,
            id: "mobile-tree",
            start: mobileConfig.animation.subStart,
            end: mobileConfig.animation.subEnd,
            scrub: true,
          },
        });

        // Animate node opacity from top 65% to top 55%
        gsap.to(node, {
          opacity: 1,
          scrollTrigger: {
            trigger: node,
            id: "mobile-tree",
            start: mobileConfig.animation.opacityStart,
            end: mobileConfig.animation.opacityEnd,
            scrub: true,
          },
        });
      }
    });

    // Animate node8 opacity (no separate branch animation)
    if (lastNode) {
      gsap.to(lastNode, {
        opacity: 1,
        scrollTrigger: {
          trigger: lastNode,
          id: "mobile-tree",
          start: mobileConfig.animation.opacityStart,
          end: mobileConfig.animation.opacityEnd,
          scrub: true,
        },
      });
    }
  }

  // Initialize on load
  window.addEventListener("load", () => {
    drawMobileBranches();
    animateMobileTree();
  });

  // Redraw on resize
  let resizeTimeout;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      if (window.innerWidth <= MOBILE_MAX_WIDTH) {
        ScrollTrigger.getAll().forEach((trigger) => {
          if (trigger.vars.id === "mobile-tree") {
            trigger.kill();
          }
        });

        drawMobileBranches();
        animateMobileTree();
      }
    }, 100);
  });
}

const MINIMUM_WIDTH = 768;

function shouldRunAnimation() {
  return window.innerWidth >= MINIMUM_WIDTH;
}

// ====== CONFIGURATION VALUES ======
// You can easily adjust these values based on screen size

const config = {
  // Branch 1 configuration
  branch1: {
    upBeforeRight:
      window.innerWidth >= 1024 ? 150 : window.innerWidth >= 768 ? 100 : 40,
    rightDistance:
      window.innerWidth >= 1024 ? 75 : window.innerWidth >= 768 ? 25 : 40,
    aboveNode1:
      window.innerWidth >= 1024 ? 100 : window.innerWidth >= 768 ? 50 : 60,
    node2BranchOffset:
      window.innerWidth >= 1024 ? 75 : window.innerWidth >= 768 ? 30 : 40,
    animationSpeed:
      window.innerWidth >= 1024
        ? "top -5%"
        : window.innerWidth >= 768
        ? "top 0%"
        : "top 5%",
  },
  // Branch 2 configuration
  branch2: {
    animationSpeed:
      window.innerWidth >= 1024
        ? "top 40%"
        : window.innerWidth >= 768
        ? "top 40%"
        : "top 40%",
  },
  // Branch 3 configuration
  branch3: {
    pastNode3:
      window.innerWidth >= 1024 ? 50 : window.innerWidth >= 768 ? 20 : 30,
    animationSpeed:
      window.innerWidth >= 1024
        ? "top 40%"
        : window.innerWidth >= 768
        ? "top 40%"
        : "top 40%",
  },
  // Branch 4 configuration
  branch4: {
    aboveNode6:
      window.innerWidth >= 1024 ? 50 : window.innerWidth >= 768 ? 20 : 30,
    aboveNode8:
      window.innerWidth >= 1024 ? 50 : window.innerWidth >= 768 ? 40 : 30,
    leftOfNode8:
      window.innerWidth >= 1024 ? 100 : window.innerWidth >= 768 ? 75 : 60,
  },
  // Inverse branches (6, 7, 8) configuration
  inverse: {
    node6Start:
      window.innerWidth >= 1024 ? 70 : window.innerWidth >= 768 ? 70 : 70,
    node7Stagger:
      window.innerWidth >= 1024 ? 0.5 : window.innerWidth >= 768 ? 0.5 : 0.5,
    node8Stagger:
      window.innerWidth >= 1024 ? 1.0 : window.innerWidth >= 768 ? 1.0 : 1.0,
    endAt:
      window.innerWidth >= 1024
        ? "top 70%"
        : window.innerWidth >= 768
        ? "top 70%"
        : "top 70%",
    opacityStart:
      window.innerWidth >= 1024
        ? "top 90%"
        : window.innerWidth >= 768
        ? "top 90%"
        : "top 90%",
  },
  // General opacity configuration
  opacity: {
    normalStart:
      window.innerWidth >= 1024
        ? "top 70%"
        : window.innerWidth >= 768
        ? "top 70%"
        : "top 70%",
    normalEnd:
      window.innerWidth >= 1024
        ? "top 68%"
        : window.innerWidth >= 768
        ? "top 68%"
        : "top 68%",
  },
};

// ====== END CONFIGURATION ======

if (shouldRunAnimation()) {
  gsap.registerPlugin(ScrollTrigger);

  // Draw branches connecting center to each text node
  function drawBranches() {
    const svg = document.getElementById("branchSvg");
    const centerNode = document.getElementById("centerNode");
    const textNodes = document.querySelectorAll(".text-node");

    // Clear existing paths
    svg.innerHTML = "";

    // Get center position
    const centerRect = centerNode.getBoundingClientRect();
    const containerRect = svg.parentElement.getBoundingClientRect();

    const centerX = centerRect.left + centerRect.width / 2 - containerRect.left;
    const centerY = centerRect.top + centerRect.height / 2 - containerRect.top;

    // Get all node positions (including text nodes inside them)
    const nodes = {};
    for (let i = 1; i <= 8; i++) {
      const node = document.querySelector(`[data-node="node${i}"]`);
      if (node) {
        const rect = node.getBoundingClientRect();
        nodes[`node${i}`] = {
          element: node,
          centerX: rect.left + rect.width / 2 - containerRect.left,
          centerY: rect.top + rect.height / 2 - containerRect.top,
          top: rect.top - containerRect.top,
          bottom: rect.bottom - containerRect.top,
          left: rect.left - containerRect.left,
          right: rect.right - containerRect.left,
        };
      }

      // Also get textnode positions
      const textNode = document.querySelector(`[data-node="textnode${i}"]`);
      if (textNode) {
        const rect = textNode.getBoundingClientRect();
        nodes[`textnode${i}`] = {
          element: textNode,
          centerX: rect.left + rect.width / 2 - containerRect.left,
          centerY: rect.top + rect.height / 2 - containerRect.top,
          top: rect.top - containerRect.top,
          bottom: rect.bottom - containerRect.top,
          left: rect.left - containerRect.left,
          right: rect.right - containerRect.left,
        };
      }
    }

    // Draw all branches
    drawBranch1(svg, centerX, centerY, nodes);
    drawBranch2(svg, centerX, centerY, nodes);
    drawBranch3(svg, centerX, centerY, nodes);
    drawBranch4(svg, centerX, centerY, nodes);
  }

  // BRANCH 1: To node1 with sub-branches to textnode2 and textnode4
  function drawBranch1(svg, centerX, centerY, nodes) {
    const node1 = nodes.node1;
    const node2 = nodes.node2;
    const node4 = nodes.node4;
    const textnode2 = nodes.textnode2;
    const textnode4 = nodes.textnode4;

    let path = [];
    let currentX = centerX;
    let currentY = centerY;

    // Start at center
    path.push(`M ${currentX} ${currentY}`);

    // 1. Go up (using config value)
    currentY = currentY - config.branch1.upBeforeRight;
    path.push(`L ${currentX} ${currentY}`);

    // 2. Go right (using config value)
    currentX = currentX + config.branch1.rightDistance;
    path.push(`L ${currentX} ${currentY}`);

    // Variables to store branch points
    let branch11StartX = null;
    let branch11StartY = null;
    let branch12StartX = null;
    let branch12StartY = null;

    // 3. Go up until above node1
    const targetY = node1.top - config.branch1.aboveNode1;
    const node2BranchY = node2.bottom + config.branch1.node2BranchOffset;

    // Check for branch points along the vertical path
    if (node4.centerY > targetY && node4.centerY < currentY) {
      // Check if node2 branch point comes first
      if (node2BranchY < currentY && node2BranchY > node4.centerY) {
        // Go to node2 branch point first
        currentY = node2BranchY;
        path.push(`L ${currentX} ${currentY}`);
        branch12StartX = currentX;
        branch12StartY = currentY;

        // Then go to node4's height
        currentY = textnode4.centerY;
        path.push(`L ${currentX} ${currentY}`);
        branch11StartX = currentX;
        branch11StartY = currentY;
      } else {
        // Go to node4's height first
        currentY = textnode4.centerY;
        path.push(`L ${currentX} ${currentY}`);
        branch11StartX = currentX;
        branch11StartY = currentY;

        // Check if node2 branch point is still ahead
        if (node2BranchY > targetY && node2BranchY < currentY) {
          currentY = node2BranchY;
          path.push(`L ${currentX} ${currentY}`);
          branch12StartX = currentX;
          branch12StartY = currentY;
        }
      }

      // Continue up to target
      currentY = targetY;
      path.push(`L ${currentX} ${currentY}`);
    } else {
      // Check if node2 branch point is on the path
      if (node2BranchY > targetY && node2BranchY < currentY) {
        currentY = node2BranchY;
        path.push(`L ${currentX} ${currentY}`);
        branch12StartX = currentX;
        branch12StartY = currentY;
      }

      // Just go up to target
      currentY = targetY;
      path.push(`L ${currentX} ${currentY}`);
    }

    // 4. Go right until middle of node1
    currentX = node1.centerX;
    path.push(`L ${currentX} ${currentY}`);

    // 5. Go down to node1 CENTER
    currentY = node1.centerY;
    path.push(`L ${currentX} ${currentY}`);

    // Create the main branch path
    createPathElement(
      svg,
      path.join(" "),
      node1.element,
      "branch1-main",
      false
    );

    // === BRANCH 1.1: To textnode4 (inside node4) ===
    if (branch11StartX !== null && textnode4) {
      let path11 = [];
      path11.push(`M ${branch11StartX} ${branch11StartY}`);
      path11.push(`L ${textnode4.centerX} ${branch11StartY}`);
      createPathElement(
        svg,
        path11.join(" "),
        node4.element,
        "branch1-1",
        false
      );
    }

    // === BRANCH 1.2: To textnode2 (inside node2) ===
    if (branch12StartX !== null && textnode2) {
      let path12 = [];
      path12.push(`M ${branch12StartX} ${branch12StartY}`);
      path12.push(`L ${textnode2.centerX} ${branch12StartY}`);
      path12.push(`L ${textnode2.centerX} ${textnode2.bottom}`);
      createPathElement(
        svg,
        path12.join(" "),
        node2.element,
        "branch1-2",
        false
      );
    }
  }

  // BRANCH 2: Goes right from center-node, then up into node5
  function drawBranch2(svg, centerX, centerY, nodes) {
    const node5 = nodes.node5;

    let path = [];
    let currentX = centerX;
    let currentY = centerY;

    // Start at center
    path.push(`M ${currentX} ${currentY}`);

    // Go right until reaching same width as centerX of node5
    currentX = node5.centerX;
    path.push(`L ${currentX} ${currentY}`);

    // Go up into node5
    currentY = node5.centerY;
    path.push(`L ${currentX} ${currentY}`);

    createPathElement(
      svg,
      path.join(" "),
      node5.element,
      "branch2-main",
      false
    );
  }

  // BRANCH 3: To node3 with sub-branch to node7
  function drawBranch3(svg, centerX, centerY, nodes) {
    const node3 = nodes.node3;
    const node7 = nodes.node7;

    let path = [];
    let currentX = centerX;
    let currentY = centerY;

    // Start at center
    path.push(`M ${currentX} ${currentY}`);

    // 1. Go left until past node3 (using config value)
    currentX = node3.left - config.branch3.pastNode3;
    path.push(`L ${currentX} ${currentY}`);

    // Check if we need to create branch point for node7
    let branch31StartX = null;
    let branch31StartY = null;

    // 2. Go up until reaching same height as centerY of node3
    const targetY = node3.centerY;

    // Check if node7's centerX is between current position and node3
    if (node7.centerX < centerX && node7.centerX > currentX) {
      // Create branch point at node7's centerX
      currentX = node7.centerX;
      path.push(`L ${currentX} ${currentY}`);
      branch31StartX = currentX;
      branch31StartY = currentY;

      // Continue left to target
      currentX = node3.left - config.branch3.pastNode3;
      path.push(`L ${currentX} ${currentY}`);
    }

    // Go up to node3's centerY
    currentY = targetY;
    path.push(`L ${currentX} ${currentY}`);

    // 3. Go right into center of node3
    currentX = node3.centerX;
    path.push(`L ${currentX} ${currentY}`);

    createPathElement(
      svg,
      path.join(" "),
      node3.element,
      "branch3-main",
      false
    );

    // === BRANCH 3.1: To node7 ===
    if (branch31StartX !== null) {
      let path31 = [];
      path31.push(`M ${branch31StartX} ${branch31StartY}`);
      path31.push(`L ${branch31StartX} ${node7.centerY}`);
      createPathElement(
        svg,
        path31.join(" "),
        node7.element,
        "branch3-1",
        true
      ); // Inverse for node7
    }
  }

  // BRANCH 4: To node6 with sub-branch to node8
  function drawBranch4(svg, centerX, centerY, nodes) {
    const node6 = nodes.node6;
    const node8 = nodes.node8;

    let path = [];
    let currentX = centerX;
    let currentY = centerY;

    // Start at center
    path.push(`M ${currentX} ${currentY}`);

    // Variables to store branch point
    let branch41StartX = null;
    let branch41StartY = null;

    // 1. Go down until above top of node6 (using config value)
    const branch41Y = node6.top - config.branch4.aboveNode6;
    currentY = branch41Y;
    path.push(`L ${currentX} ${currentY}`);

    // Save branch point for 4.1
    branch41StartX = currentX;
    branch41StartY = currentY;

    // 2. Continue down into center of node6
    currentY = node6.centerY;
    path.push(`L ${currentX} ${currentY}`);

    createPathElement(svg, path.join(" "), node6.element, "branch4-main", true); // Inverse for node6

    // === BRANCH 4.1: To node8 ===
    if (branch41StartX !== null) {
      let path41 = [];
      path41.push(`M ${branch41StartX} ${branch41StartY}`);

      // Go right until width equals centerX of node8
      path41.push(`L ${node8.centerX} ${branch41StartY}`);

      // Go down until above top of node8 (using config value)
      const targetY = node8.top - config.branch4.aboveNode8;
      path41.push(`L ${node8.centerX} ${targetY}`);

      // Go left until past node8 (using config value)
      const targetX = node8.left - config.branch4.leftOfNode8;
      path41.push(`L ${targetX} ${targetY}`);

      // Go down until equal to centerY of node8
      path41.push(`L ${targetX} ${node8.centerY}`);

      // Go right into center of node8
      path41.push(`L ${node8.centerX} ${node8.centerY}`);

      createPathElement(
        svg,
        path41.join(" "),
        node8.element,
        "branch4-1",
        true
      ); // Inverse for node8
    }
  }

  // Create SVG path element with ID for animation
  // targetNode is the element that will trigger the animation
  // isInverse determines if animation goes from center to node (true) or node to center (false)
  function createPathElement(svg, pathData, targetNode, branchId, isInverse) {
    const pathElement = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "path"
    );
    pathElement.setAttribute("d", pathData);
    pathElement.setAttribute("class", "branch");
    pathElement.setAttribute("id", branchId);

    // Store the trigger element and direction as data attributes
    if (targetNode) {
      pathElement.setAttribute(
        "data-trigger",
        targetNode.getAttribute("data-node")
      );
    }
    pathElement.setAttribute("data-inverse", isInverse ? "true" : "false");

    svg.appendChild(pathElement);

    // Setup for animation
    const length = pathElement.getTotalLength();
    pathElement.style.strokeDasharray = length;

    if (isInverse) {
      // For inverse: start hidden at full offset (will animate to 0)
      pathElement.style.strokeDashoffset = length;
    } else {
      // For normal: start hidden at negative offset (will animate to 0)
      pathElement.style.strokeDashoffset = -length;
    }

    return pathElement;
  }

  // Animate branches and text nodes
  function animateTree() {
    const textNodes = document.querySelectorAll(".text-node");
    const centerNode = document.getElementById("centerNode");

    // Set initial opacity for all wrap elements
    for (let i = 1; i <= 8; i++) {
      const wrap = document.querySelector(`[data-node="wrap${i}"]`);
      if (wrap) {
        gsap.set(wrap, { opacity: 0.3 });
      }
    }

    // Animate branches for nodes 6, 7, 8 (inverse - from center when center-node reaches top 70%)
    const inverseBranches = [
      { branches: ["#branch4-main"], node: "node6", wrap: "wrap6", stagger: 0 },
      {
        branches: ["#branch3-1"],
        node: "node7",
        wrap: "wrap7",
        stagger: config.inverse.node7Stagger,
      },
      {
        branches: ["#branch4-1"],
        node: "node8",
        wrap: "wrap8",
        stagger: config.inverse.node8Stagger,
      },
    ];

    inverseBranches.forEach(({ branches, node, wrap, stagger }) => {
      const nodeElement = document.querySelector(`[data-node="${node}"]`);
      const wrapElement = document.querySelector(`[data-node="${wrap}"]`);

      // Animate all branch parts with the same timing
      branches.forEach((branchId) => {
        const branchElement = document.querySelector(branchId);

        if (branchElement && nodeElement) {
          // Animate branch from center-node reaching configured start (with stagger) to target node reaching configured end
          gsap.to(branchElement, {
            strokeDashoffset: 0,
            scrollTrigger: {
              trigger: centerNode,
              start: `top ${config.inverse.node6Start - stagger * 50}%`,
              endTrigger: nodeElement,
              end: config.inverse.endAt,
              scrub: true,
              // markers: true
            },
          });
        }
      });

      // Opacity animation for wrap - when node reaches configured opacity start
      if (wrapElement && nodeElement) {
        gsap.to(wrapElement, {
          opacity: 1,
          scrollTrigger: {
            trigger: nodeElement,
            start: config.inverse.opacityStart,
            end: "top 88%",
            scrub: true,
          },
        });
      }
    });

    // Animate each text node and its associated branch (normal direction)
    textNodes.forEach((node) => {
      const nodeId = node.getAttribute("data-node");

      // Skip nodes 6, 7, 8 as they're handled above
      if (nodeId === "node6" || nodeId === "node7" || nodeId === "node8") {
        return;
      }

      // Find all branches associated with this node
      const branchSelectors = [];
      let branchEndPoint = "top 40%"; // Default end point
      let wrapId = null;

      // Map nodes to their branches and wraps
      if (nodeId === "node1") {
        branchSelectors.push("#branch1-main");
        branchEndPoint = config.branch1.animationSpeed;
        wrapId = "wrap1";
      }
      if (nodeId === "node2") {
        branchSelectors.push("#branch1-2");
        branchEndPoint = config.branch1.animationSpeed;
        wrapId = "wrap2";
      }
      if (nodeId === "node4") {
        branchSelectors.push("#branch1-1");
        branchEndPoint = config.branch1.animationSpeed;
        wrapId = "wrap4";
      }
      if (nodeId === "node5") {
        branchSelectors.push("#branch2-main");
        branchEndPoint = config.branch2.animationSpeed;
        wrapId = "wrap5";
      }
      if (nodeId === "node3") {
        branchSelectors.push("#branch3-main");
        branchEndPoint = config.branch3.animationSpeed;
        wrapId = "wrap3";
      }

      // Animate wrap opacity (instead of node)
      if (wrapId) {
        const wrapElement = document.querySelector(`[data-node="${wrapId}"]`);
        if (wrapElement) {
          gsap.to(wrapElement, {
            opacity: 1,
            scrollTrigger: {
              trigger: node,
              start: config.opacity.normalStart,
              end: config.opacity.normalEnd,
              scrub: true,
            },
          });
        }
      }

      // Animate branches growing from node towards center
      branchSelectors.forEach((selector) => {
        const branch = document.querySelector(selector);
        if (branch) {
          gsap.to(branch, {
            strokeDashoffset: 0,
            scrollTrigger: {
              trigger: node,
              start: "top 68%",
              end: branchEndPoint,
              scrub: true,
            },
          });
        }
      });
    });
  }

  // Initialize on load
  window.addEventListener("load", () => {
    drawBranches();
    animateTree();
  });

  // Redraw on resize and reset animations
  let resizeTimeout;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      // Kill existing ScrollTriggers
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());

      // Redraw and reanimate
      drawBranches();
      animateTree();
    }, 100);
  });
}
