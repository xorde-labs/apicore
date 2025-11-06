import { LogLevel } from '../enums/LogLevel';

export type APICoreLoggerOptions = {
	context: string;
	level: LogLevel;
	customOutput?: (level: LogLevel, ...messages: any[]) => void;
};

export class APICoreLogger {
	level: LogLevel;
	context: string;
	customOutput?: (level: LogLevel, ...messages: any[]) => void;

	constructor(private options: APICoreLoggerOptions) {
		this.level = options.level || LogLevel.INFO;
		this.context = options.context || 'APICore';
		this.customOutput = options.customOutput;
	}

	getLevel(): LogLevel {
		return this.level;
	}

	setLevel(level: LogLevel) {
		this.level = level;
	}

	/**
	 * Log a message, if the log level is high enough
	 * Also consider using aliases: `info()`, `error()`, `warn()`, `debug()`, `verbose()`
	 * @param level
	 * @param messages
	 */
	log(level: LogLevel, ...messages: any[]) {
		if (this.level < level) return;
		this.context.length > 0 && messages.unshift(`[${this.context}]`);
		this.customOutput?.(level, ...messages) || console.log(...messages);
	}

	/** Log a message with level `INFO` */
	info(...messages: any[]) {
		this.log(LogLevel.INFO, ...messages);
	}

	/** Log a message with level `ERROR` */
	error(...messages: any[]) {
		this.log(LogLevel.ERROR, ...messages);
	}

	/** Log a message with level `WARN` */
	warn(...messages: any[]) {
		this.log(LogLevel.WARN, ...messages);
	}

	/** Log a message with level `DEBUG` */
	debug(...messages: any[]) {
		this.log(LogLevel.DEBUG, ...messages);
	}

	/** Log a message with level `VERBOSE` */
	verbose(...messages: any[]) {
		this.log(LogLevel.VERBOSE, ...messages);
	}
}
