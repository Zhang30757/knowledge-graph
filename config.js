// config.js - 图谱可视化配置
const graphOptions = {
  nodes: {
    shape: 'dot',
    font: {
      size: 14,
      color: '#333333',
      face: 'Microsoft YaHei'
    },
    borderWidth: 2,
    borderWidthSelected: 4,
    shadow: true
  },
  edges: {
    width: 2,
    font: {
      size: 12,
      align: 'middle'
    },
    smooth: {
      type: 'continuous',
      roundness: 0.5
    },
    selectionWidth: 3
  },
  physics: {
    enabled: true,
    solver: 'forceAtlas2Based',
    forceAtlas2Based: {
      gravitationalConstant: -50,
      centralGravity: 0.01,
      springLength: 100,
      springConstant: 0.08,
      damping: 0.4
    },
    stabilization: {
      enabled: true,
      iterations: 1000,
      updateInterval: 100
    }
  },
  interaction: {
    hover: true,
    hoverConnectedEdges: true,
    selectConnectedEdges: true,
    dragNodes: true,
    dragView: true,
    zoomView: true,
    navigationButtons: true,
    keyboard: {
      enabled: true,
      speed: { x: 10, y: 10, zoom: 0.02 }
    }
  },
  layout: {
    improvedLayout: true
  }
};

// 布局配置
const layoutOptions = {
  hierarchical: {
    enabled: true,
    direction: 'UD',  // 上下布局
    sortMethod: 'directed',
    levelSeparation: 150,
    nodeSpacing: 100
  },
  force: {
    enabled: false  // 通过physics配置控制
  }
};