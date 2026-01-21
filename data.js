// data.js - 处理你的Neo4j数据
const rawData = {
  "graphData": {
    "relationships": [
      { "from": 0, "to": 3, "type": "关联", "properties": {} },
      { "from": 0, "to": 4, "type": "前置", "properties": {} },
      { "from": 3, "to": 2, "type": "属于", "properties": {} },
      { "from": 4, "to": 3, "type": "属于", "properties": {} },
      { "from": 5, "to": 6, "type": "关联", "properties": {} },
      { "from": 5, "to": 0, "type": "前置", "properties": {} },
      { "from": 6, "to": 0, "type": "前置", "properties": {} },
      { "from": 6, "to": 5, "type": "关联", "properties": {} }
    ],
    "nodes": [
      {
        "id": 0,
        "properties": {
          "名称": "知识点1.1.2",
          "标签": "考点;难点",
          "节点说明": "",
          "知识点分类": "事实性"
        },
        "labels": ["知识点"]
      },
      {
        "id": 2,
        "properties": { "名称": "分类1" },
        "labels": ["分类"]
      },
      {
        "id": 3,
        "properties": { "名称": "分类1.1" },
        "labels": ["分类"]
      },
      {
        "id": 4,
        "properties": { "名称": "分类1.1.1" },
        "labels": ["分类"]
      },
      {
        "id": 5,
        "properties": { "名称": "知识点1.2" },
        "labels": ["知识点"]
      },
      {
        "id": 6,
        "properties": { "名称": "知识点1.3" },
        "labels": ["知识点"]
      }
    ]
  }
};

// 数据转换函数
function transformData(rawData) {
  const nodes = rawData.graphData.nodes.map(node => ({
    id: node.id,
    label: node.properties.名称 || `节点${node.id}`,
    group: node.labels[0] || '未知',
    title: formatNodeTooltip(node),
    color: getNodeColor(node.labels[0]),
    shape: node.labels[0] === '分类' ? 'box' : 'dot',
    size: calculateNodeSize(node),
    properties: node.properties
  }));

  const edges = rawData.graphData.relationships
    .filter(rel => rel.from !== null && rel.to !== null)
    .map(rel => ({
      from: rel.from,
      to: rel.to,
      label: rel.type,
      color: getEdgeColor(rel.type),
      arrows: 'to',
      dashes: rel.type === '关联'
    }));

  return { nodes, edges };
}

// 辅助函数
function formatNodeTooltip(node) {
  const props = node.properties;
  let tooltip = `<b>${props.名称}</b><br>`;
  tooltip += `类型: ${node.labels[0]}<br>`;
  if (props.标签) tooltip += `标签: ${props.标签}<br>`;
  if (props.知识点分类) tooltip += `分类: ${props.知识点分类}`;
  return tooltip;
}

function getNodeColor(label) {
  const colors = {
    '知识点': '#3498db',  // 蓝色
    '分类': '#2ecc71'     // 绿色
  };
  return colors[label] || '#95a5a6';
}

function getEdgeColor(type) {
  const colors = {
    '前置': '#e74c3c',  // 红色
    '属于': '#95a5a6',  // 灰色
    '关联': '#3498db'   // 蓝色
  };
  return colors[type] || '#000000';
}

function calculateNodeSize(node) {
  let size = 20;
  if (node.labels[0] === '分类') size = 15;
  if (node.properties.标签 && node.properties.标签.includes('考点')) size = 25;
  if (node.properties.标签 && node.properties.标签.includes('难点')) size += 5;
  return size;
}

// 导出处理后的数据
const knowledgeGraphData = transformData(rawData);