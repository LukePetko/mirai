import { clock, subscribe } from "./handlers";
import { importAll } from "./loader";
import type { ClockEvent, MiraiEvent } from "./types";
import ctxBuilder from "./util/ctxBuilder";

const imports = await importAll();

for (const [name, automation] of Object.entries(imports)) {
	const context = ctxBuilder(name, automation.require);

	const handle = async (event: MiraiEvent | ClockEvent) => {
		try {
			await automation.f(event, context);
		} catch (error) {
			console.error(`[${name}] crashed:`, error);
		}
	};

	if (automation.cron) clock(handle, name, automation.cron);
	else subscribe(handle);
}
