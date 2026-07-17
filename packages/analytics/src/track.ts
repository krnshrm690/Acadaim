import { TrackingPlan, type EventName, type EventPayload } from './tracking-plan';

export interface AnalyticsSink {
  send: (event: EventName, payload: Record<string, unknown>) => void;
}

/** No-op sink used until a real provider (e.g. PostHog/Segment) is wired in. */
export const noopSink: AnalyticsSink = { send: () => {} };

let sink: AnalyticsSink = noopSink;

export function configureAnalytics(nextSink: AnalyticsSink): void {
  sink = nextSink;
}

/** Validates the payload against the tracking plan before dispatching — a schema-drifted call throws in dev. */
export function track<N extends EventName>(event: N, payload: EventPayload<N>): void {
  const schema = TrackingPlan[event];
  const parsed = schema.safeParse(payload);
  if (!parsed.success) {
    throw new Error(`analytics: "${event}" payload failed tracking-plan validation: ${parsed.error.message}`);
  }
  sink.send(event, parsed.data);
}
