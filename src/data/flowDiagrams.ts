import { FlowDiagramData, Topic } from '../types/course';
import { flowDiagramsPart1 } from './flowDiagramsPart1';
import { flowDiagramsPart2 } from './flowDiagramsPart2';

export const allFlowDiagrams: FlowDiagramData[] = [...flowDiagramsPart1, ...flowDiagramsPart2];

export function getFlowDiagramById(id: string): FlowDiagramData | undefined {
  return allFlowDiagrams.find(d => d.id === id);
}

/** Automatically selects the most relevant animated flow diagram for any CSC-352 topic */
export function getFlowDiagramForTopic(topic: Topic): FlowDiagramData {
  const hay = `${topic.id} ${topic.title}`.toLowerCase();

  if (hay.includes('storage') || hay.includes('cookie')) {
    return hay.includes('remove') || hay.includes('update') || hay.includes('get')
      ? getFlowDiagramById('storage-retrieve-update-remove')!
      : getFlowDiagramById('storage-save')!;
  }
  if (hay.includes('fetch')) return getFlowDiagramById('web-fetch-workflow')!;
  if (hay.includes('xmlhttp') || hay.includes('xhr') || hay.includes('ajax')) return getFlowDiagramById('web-xhr-workflow')!;
  if (hay.includes('json')) return getFlowDiagramById('web-json-flow')!;
  if (hay.includes('rest') || hay.includes('api')) return getFlowDiagramById('web-rest-api')!;
  if (topic.moduleId === 'mod-5') return getFlowDiagramById('web-http-cycle')!;

  if (hay.includes('promise') || hay.includes('async') || hay.includes('await')) {
    return getFlowDiagramById('js-promises-async')!;
  }
  if (hay.includes('propagation') || hay.includes('bubbl') || hay.includes('captur') || hay.includes('delegat')) {
    return getFlowDiagramById('dom-event-propagation')!;
  }
  if (topic.moduleId === 'mod-4' || hay.includes('event') || hay.includes('listener')) {
    return getFlowDiagramById('dom-event-listener')!;
  }
  if (hay.includes('create') || hay.includes('append') || hay.includes('remove') || hay.includes('insert')) {
    return getFlowDiagramById('dom-create-remove')!;
  }
  if (hay.includes('parent') || hay.includes('child') || hay.includes('sibling') || hay.includes('tree') || hay.includes('travers')) {
    return getFlowDiagramById('dom-tree-structure')!;
  }
  if (hay.includes('select') || hay.includes('queryselector') || hay.includes('getelement')) {
    return getFlowDiagramById('dom-selection-methods')!;
  }
  if (topic.moduleId === 'mod-3') return getFlowDiagramById('dom-pipeline')!;

  if (hay.includes('map') || hay.includes('filter') || hay.includes('reduce') || hay.includes('find') || hay.includes('array')) {
    return getFlowDiagramById('js-array-methods')!;
  }
  if (hay.includes('closure') || hay.includes('scope') || hay.includes('hoist')) {
    return getFlowDiagramById('js-scope-closures')!;
  }
  if (hay.includes('function') || hay.includes('arrow') || hay.includes('callback')) {
    return getFlowDiagramById('js-functions')!;
  }
  if (hay.includes('loop') || hay.includes('for') || hay.includes('while')) {
    return getFlowDiagramById('js-loops')!;
  }
  if (hay.includes('if') || hay.includes('condition') || hay.includes('switch') || hay.includes('ternary')) {
    return getFlowDiagramById('js-conditionals')!;
  }
  if (hay.includes('variable') || hay.includes('const') || hay.includes('let') || hay.includes('type') || hay.includes('string') || hay.includes('number')) {
    return getFlowDiagramById('js-variables-types')!;
  }

  return getFlowDiagramById('js-execution-flow')!;
}
