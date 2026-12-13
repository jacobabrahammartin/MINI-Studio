import { DOMAINS } from '../core.js';
//#region Compile immutable dependency graph once
export function compileTasks(input, capacity = 128) {
    if (!Number.isSafeInteger(capacity) || capacity < 1 || input.length > capacity)
        throw new RangeError('Task capacity');
    const map = new Map();
    input.forEach(t => {
        if (!t.id || map.has(t.id) || !Number.isSafeInteger(t.cost) || t.cost < 1 || typeof t.run !== 'function')
            throw new Error(`Invalid task ${t.id}`);
        if (t.work !== 'required' && t.work !== 'maintenance')
            throw new Error(`Unknown work class ${t.id}`);
        if (!['frame', 'revision', 'manual'].includes(t.trigger.kind))
            throw new Error(`Unknown trigger ${t.id}`);
        const trigger = t.trigger.kind === 'revision' ? Object.freeze({ kind: 'revision', domains: Object.freeze([...new Set(t.trigger.domains)]) }) : Object.freeze({ ...t.trigger });
        if (trigger.kind === 'revision' && (!trigger.domains.length || trigger.domains.some(d => !DOMAINS.includes(d))))
            throw new Error(`Invalid domains ${t.id}`);
        map.set(t.id, Object.freeze({ ...t, after: Object.freeze([...new Set(t.after)].sort()), trigger }));
    });
    const result = [], marks = new Map();
    const visit = (id) => {
        const mark = marks.get(id);
        if (mark === 'done')
            return;
        if (mark === 'visiting')
            throw new Error(`Dependency cycle at ${id}`);
        const task = map.get(id);
        if (!task)
            throw new Error(`Unknown dependency ${id}`);
        marks.set(id, 'visiting');
        task.after.forEach(dep => {
            if (task.work === 'required' && map.get(dep)?.work === 'maintenance')
                throw new Error(`Required task depends on maintenance: ${id}`);
            visit(dep);
        });
        marks.set(id, 'done');
        result.push(task);
    };
    // Required tasks first; canonical ID ordering is independent of registration order.
    [...map.values()].sort((a, b) => (a.work === b.work ? 0 : a.work === 'required' ? -1 : 1) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0)).forEach(t => visit(t.id));
    return Object.freeze(result);
}
//#endregion
