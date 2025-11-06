interface APIRoutesPaths {
	[route: string]: {
		auth: boolean;
		routeOverride?: string;
		requestType?: any;
		responseType: any;
	};
}

export interface APIRoutesInterface {
	basePath: string;
	paths: APIRoutesPaths;
}
