export function qualityTask(host, governor, window, after = []) {
    let firstEligible = 0;
    return { id: 'rendercore.quality', after, work: 'required', trigger: { kind: 'frame' }, cost: 1, run: ctx => {
            const sample = host.readMeasurement();
            if (!sample)
                return;
            if (sample.sequence >= ctx.sequence)
                throw new Error('Expected completed prior frame measurement');
            // A delayed timer result from a pre-change frame cannot vote on the new quality profile.
            if (sample.sequence < firstEligible)
                return;
            const summary = window.push(sample);
            if (sample.activity !== 'active')
                governor.resetEvidence();
            if (!summary)
                return;
            const decision = governor.evaluate(summary);
            if (!decision)
                return;
            // A throwing host faults the scheduler. Reconcile before acknowledging pending proposal/recovery.
            const result = host.applyQuality(decision);
            governor.acknowledge(decision.id, result);
            if (result === 'applied') {
                firstEligible = ctx.sequence;
                window.reset();
                ctx.invalidate();
            }
        } };
}
//#endregion
