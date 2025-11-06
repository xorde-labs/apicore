export class decoratorRegistry {
	static decorators: any = {};
	static registerDecorator(decoratorName: string, decorator: any, parameterIndex: number) {
		decoratorRegistry.decorators[decoratorName] = { decorator, parameterIndex };
	}
	static getDecorator(decoratorName: string) {
		return decoratorRegistry.decorators[decoratorName];
	}
}
