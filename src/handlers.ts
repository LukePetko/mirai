import type { Handler } from "./types";
import { Cron } from "croner";

export const handlers = new Set<Handler>();

export const subscribe = (h: Handler) => {
	handlers.add(h);
	return () => handlers.delete(h);
};

export const clock = (h: Handler, name: string, cron: string[] = []) => {
	for (const expression of cron) {
		new Cron(
			expression,
			{
				name: `${name}:${expression}`,
				timezone: "Europe/Bratislava",
				catch: (error) =>
					console.error(`[${name}] cron "${expression}" crashed:`, error),
			},
			() =>
				h({
					source: "clock",
					event_type: "time",
					cron: expression,
					firedAt: new Date(),
				}),
		);
	}
};
