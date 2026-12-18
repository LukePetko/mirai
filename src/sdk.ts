export type {
	Automation,
	AutomationContext,
	Cap,
	MiraiEvent,
	HassState,
	EntityId,
	Register,
	StateOf,
} from "./types";
import type { Automation, Cap, EntityId, ServiceData, StateOf } from "./types";

export type SceneEntities = {
	[E in EntityId]?: { state: StateOf<E> } & (E extends `${infer D}.${string}`
		? ServiceData<D, "turn_on">
		: never);
};

export const defineAutomation = <R extends Cap = never>(a: Automation<R>) => a;
