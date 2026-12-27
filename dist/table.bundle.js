(function(global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports =  factory() :
  typeof define === 'function' && define.amd ? define([], factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, (global.FetchTable = factory()));
})(this, function() {
// node_modules/.pnpm/zod@4.4.3/node_modules/zod/v4/core/core.js
	var _a;
	/*@__NO_SIDE_EFFECTS__*/
	function $constructor(name, initializer, params) {
		function init(inst, def) {
			if (!inst._zod) Object.defineProperty(inst, "_zod", {
				value: {
					def,
					constr: _,
					traits: /* @__PURE__ */ new Set()
				},
				enumerable: false
			});
			if (inst._zod.traits.has(name)) return;
			inst._zod.traits.add(name);
			initializer(inst, def);
			const proto = _.prototype;
			const keys = Object.keys(proto);
			for (let i = 0; i < keys.length; i++) {
				const k = keys[i];
				if (!(k in inst)) inst[k] = proto[k].bind(inst);
			}
		}
		const Parent = params?.Parent ?? Object;
		class Definition extends Parent {}
		Object.defineProperty(Definition, "name", { value: name });
		function _(def) {
			var _a;
			const inst = params?.Parent ? new Definition() : this;
			init(inst, def);
			(_a = inst._zod).deferred ?? (_a.deferred = []);
			for (const fn of inst._zod.deferred) fn();
			return inst;
		}
		Object.defineProperty(_, "init", { value: init });
		Object.defineProperty(_, Symbol.hasInstance, { value: (inst) => {
			if (params?.Parent && inst instanceof params.Parent) return true;
			return inst?._zod?.traits?.has(name);
		} });
		Object.defineProperty(_, "name", { value: name });
		return _;
	}
	var $ZodAsyncError = class extends Error {
		constructor() {
			super(`Encountered Promise during synchronous parse. Use .parseAsync() instead.`);
		}
	};
	(_a = globalThis).__zod_globalConfig ?? (_a.__zod_globalConfig = {});
	var globalConfig = globalThis.__zod_globalConfig;
	function config(newConfig) {
		if (newConfig) Object.assign(globalConfig, newConfig);
		return globalConfig;
	}

// node_modules/.pnpm/zod@4.4.3/node_modules/zod/v4/core/util.js
	function getEnumValues(entries) {
		const numericValues = Object.values(entries).filter((v) => typeof v === "number");
		return Object.entries(entries).filter(([k, _]) => numericValues.indexOf(+k) === -1).map(([_, v]) => v);
	}
	function jsonStringifyReplacer(_, value) {
		if (typeof value === "bigint") return value.toString();
		return value;
	}
	function cached(getter) {
		return { get value() {
			{
				const value = getter();
				Object.defineProperty(this, "value", { value });
				return value;
			}
		} };
	}
	function cleanRegex(source) {
		const start = source.startsWith("^") ? 1 : 0;
		const end = source.endsWith("$") ? source.length - 1 : source.length;
		return source.slice(start, end);
	}
	var EVALUATING = /* @__PURE__*/ Symbol("evaluating");
	function defineLazy(object, key, getter) {
		let value = void 0;
		Object.defineProperty(object, key, {
			get() {
				if (value === EVALUATING) return;
				if (value === void 0) {
					value = EVALUATING;
					value = getter();
				}
				return value;
			},
			set(v) {
				Object.defineProperty(object, key, { value: v });
			},
			configurable: true
		});
	}
	var captureStackTrace = "captureStackTrace" in Error ? Error.captureStackTrace : (..._args) => {};
	function isObject(data) {
		return typeof data === "object" && data !== null && !Array.isArray(data);
	}
	function isPlainObject(o) {
		if (isObject(o) === false) return false;
		const ctor = o.constructor;
		if (ctor === void 0) return true;
		if (typeof ctor !== "function") return true;
		const prot = ctor.prototype;
		if (isObject(prot) === false) return false;
		if (Object.prototype.hasOwnProperty.call(prot, "isPrototypeOf") === false) return false;
		return true;
	}
	function shallowClone(o) {
		if (isPlainObject(o)) return { ...o };
		if (Array.isArray(o)) return [...o];
		if (o instanceof Map) return new Map(o);
		if (o instanceof Set) return new Set(o);
		return o;
	}
	var propertyKeyTypes = /* @__PURE__*/ new Set([
		"string",
		"number",
		"symbol"
	]);
	function escapeRegex(str) {
		return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
	}
	function clone(inst, def, params) {
		const cl = new inst._zod.constr(def ?? inst._zod.def);
		if (!def || params?.parent) cl._zod.parent = inst;
		return cl;
	}
	function normalizeParams(_params) {
		const params = _params;
		if (!params) return {};
		if (typeof params === "string") return { error: () => params };
		if (params?.message !== void 0) {
			if (params?.error !== void 0) throw new Error("Cannot specify both `message` and `error` params");
			params.error = params.message;
		}
		delete params.message;
		if (typeof params.error === "string") return {
			...params,
			error: () => params.error
		};
		return params;
	}
	function optionalKeys(shape) {
		return Object.keys(shape).filter((k) => {
			return shape[k]._zod.optin === "optional" && shape[k]._zod.optout === "optional";
		});
	}
	function aborted(x, startIndex = 0) {
		if (x.aborted === true) return true;
		for (let i = startIndex; i < x.issues.length; i++) if (x.issues[i]?.continue !== true) return true;
		return false;
	}
	function explicitlyAborted(x, startIndex = 0) {
		if (x.aborted === true) return true;
		for (let i = startIndex; i < x.issues.length; i++) if (x.issues[i]?.continue === false) return true;
		return false;
	}
	function prefixIssues(path, issues) {
		return issues.map((iss) => {
			var _a;
			(_a = iss).path ?? (_a.path = []);
			iss.path.unshift(path);
			return iss;
		});
	}
	function unwrapMessage(message) {
		return typeof message === "string" ? message : message?.message;
	}
	function finalizeIssue(iss, ctx, config) {
		const message = iss.message ? iss.message : unwrapMessage(iss.inst?._zod.def?.error?.(iss)) ?? unwrapMessage(ctx?.error?.(iss)) ?? unwrapMessage(config.customError?.(iss)) ?? unwrapMessage(config.localeError?.(iss)) ?? "Invalid input";
		const { inst: _inst, continue: _continue, input: _input, ...rest } = iss;
		rest.path ?? (rest.path = []);
		rest.message = message;
		if (ctx?.reportInput) rest.input = _input;
		return rest;
	}

// node_modules/.pnpm/zod@4.4.3/node_modules/zod/v4/core/errors.js
	var initializer = (inst, def) => {
		inst.name = "$ZodError";
		Object.defineProperty(inst, "_zod", {
			value: inst._zod,
			enumerable: false
		});
		Object.defineProperty(inst, "issues", {
			value: def,
			enumerable: false
		});
		inst.message = JSON.stringify(def, jsonStringifyReplacer, 2);
		Object.defineProperty(inst, "toString", {
			value: () => inst.message,
			enumerable: false
		});
	};
	var $ZodError = /* @__PURE__ */ $constructor("$ZodError", initializer);
	var $ZodRealError = /* @__PURE__ */ $constructor("$ZodError", initializer, { Parent: Error });

// node_modules/.pnpm/zod@4.4.3/node_modules/zod/v4/core/parse.js
	var _parse = (_Err) => (schema, value, _ctx, _params) => {
		const ctx = _ctx ? {
			..._ctx,
			async: false
		} : { async: false };
		const result = schema._zod.run({
			value,
			issues: []
		}, ctx);
		if (result instanceof Promise) throw new $ZodAsyncError();
		if (result.issues.length) {
			const e = new ((_params?.Err) ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
			captureStackTrace(e, _params?.callee);
			throw e;
		}
		return result.value;
	};
	var parse = /* @__PURE__*/ _parse($ZodRealError);
	var _parseAsync = (_Err) => async (schema, value, _ctx, params) => {
		const ctx = _ctx ? {
			..._ctx,
			async: true
		} : { async: true };
		let result = schema._zod.run({
			value,
			issues: []
		}, ctx);
		if (result instanceof Promise) result = await result;
		if (result.issues.length) {
			const e = new ((params?.Err) ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
			captureStackTrace(e, params?.callee);
			throw e;
		}
		return result.value;
	};
	var parseAsync = /* @__PURE__*/ _parseAsync($ZodRealError);
	var _safeParse = (_Err) => (schema, value, _ctx) => {
		const ctx = _ctx ? {
			..._ctx,
			async: false
		} : { async: false };
		const result = schema._zod.run({
			value,
			issues: []
		}, ctx);
		if (result instanceof Promise) throw new $ZodAsyncError();
		return result.issues.length ? {
			success: false,
			error: new (_Err ?? $ZodError)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
		} : {
			success: true,
			data: result.value
		};
	};
	var safeParse = /* @__PURE__*/ _safeParse($ZodRealError);
	var _safeParseAsync = (_Err) => async (schema, value, _ctx) => {
		const ctx = _ctx ? {
			..._ctx,
			async: true
		} : { async: true };
		let result = schema._zod.run({
			value,
			issues: []
		}, ctx);
		if (result instanceof Promise) result = await result;
		return result.issues.length ? {
			success: false,
			error: new _Err(result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
		} : {
			success: true,
			data: result.value
		};
	};
	var safeParseAsync = /* @__PURE__*/ _safeParseAsync($ZodRealError);

// node_modules/.pnpm/zod@4.4.3/node_modules/zod/v4/core/regexes.js
	var dateSource = `(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))`;
	var date = /*@__PURE__*/ new RegExp(`^${dateSource}$`);
	var string$1 = (params) => {
		const regex = params ? `[\\s\\S]{${params?.minimum ?? 0},${params?.maximum ?? ""}}` : `[\\s\\S]*`;
		return new RegExp(`^${regex}$`);
	};
	var number$1 = /^-?\d+(?:\.\d+)?$/;
	var boolean$1 = /^(?:true|false)$/i;

// node_modules/.pnpm/zod@4.4.3/node_modules/zod/v4/core/versions.js
	var version = {
		major: 4,
		minor: 4,
		patch: 3
	};

// node_modules/.pnpm/zod@4.4.3/node_modules/zod/v4/core/schemas.js
	var $ZodType = /*@__PURE__*/ $constructor("$ZodType", (inst, def) => {
		var _a;
		inst ?? (inst = {});
		inst._zod.def = def;
		inst._zod.bag = inst._zod.bag || {};
		inst._zod.version = version;
		const checks = [...inst._zod.def.checks ?? []];
		if (inst._zod.traits.has("$ZodCheck")) checks.unshift(inst);
		for (const ch of checks) for (const fn of ch._zod.onattach) fn(inst);
		if (checks.length === 0) {
			(_a = inst._zod).deferred ?? (_a.deferred = []);
			inst._zod.deferred?.push(() => {
				inst._zod.run = inst._zod.parse;
			});
		} else {
			const runChecks = (payload, checks, ctx) => {
				let isAborted = aborted(payload);
				let asyncResult;
				for (const ch of checks) {
					if (ch._zod.def.when) {
						if (explicitlyAborted(payload)) continue;
						if (!ch._zod.def.when(payload)) continue;
					} else if (isAborted) continue;
					const currLen = payload.issues.length;
					const _ = ch._zod.check(payload);
					if (_ instanceof Promise && ctx?.async === false) throw new $ZodAsyncError();
					if (asyncResult || _ instanceof Promise) asyncResult = (asyncResult ?? Promise.resolve()).then(async () => {
						await _;
						if (payload.issues.length === currLen) return;
						if (!isAborted) isAborted = aborted(payload, currLen);
					});
					else {
						if (payload.issues.length === currLen) continue;
						if (!isAborted) isAborted = aborted(payload, currLen);
					}
				}
				if (asyncResult) return asyncResult.then(() => {
					return payload;
				});
				return payload;
			};
			const handleCanaryResult = (canary, payload, ctx) => {
				if (aborted(canary)) {
					canary.aborted = true;
					return canary;
				}
				const checkResult = runChecks(payload, checks, ctx);
				if (checkResult instanceof Promise) {
					if (ctx.async === false) throw new $ZodAsyncError();
					return checkResult.then((checkResult) => inst._zod.parse(checkResult, ctx));
				}
				return inst._zod.parse(checkResult, ctx);
			};
			inst._zod.run = (payload, ctx) => {
				if (ctx.skipChecks) return inst._zod.parse(payload, ctx);
				if (ctx.direction === "backward") {
					const canary = inst._zod.parse({
						value: payload.value,
						issues: []
					}, {
						...ctx,
						skipChecks: true
					});
					if (canary instanceof Promise) return canary.then((canary) => {
						return handleCanaryResult(canary, payload, ctx);
					});
					return handleCanaryResult(canary, payload, ctx);
				}
				const result = inst._zod.parse(payload, ctx);
				if (result instanceof Promise) {
					if (ctx.async === false) throw new $ZodAsyncError();
					return result.then((result) => runChecks(result, checks, ctx));
				}
				return runChecks(result, checks, ctx);
			};
		}
		defineLazy(inst, "~standard", () => ({
			validate: (value) => {
				try {
					const r = safeParse(inst, value);
					return r.success ? { value: r.data } : { issues: r.error?.issues };
				} catch (_) {
					return safeParseAsync(inst, value).then((r) => r.success ? { value: r.data } : { issues: r.error?.issues });
				}
			},
			vendor: "zod",
			version: 1
		}));
	});
	var $ZodString = /*@__PURE__*/ $constructor("$ZodString", (inst, def) => {
		$ZodType.init(inst, def);
		inst._zod.pattern = [...inst?._zod.bag?.patterns ?? []].pop() ?? string$1(inst._zod.bag);
		inst._zod.parse = (payload, _) => {
			if (def.coerce) try {
				payload.value = String(payload.value);
			} catch (_) {}
			if (typeof payload.value === "string") return payload;
			payload.issues.push({
				expected: "string",
				code: "invalid_type",
				input: payload.value,
				inst
			});
			return payload;
		};
	});
	var $ZodNumber = /*@__PURE__*/ $constructor("$ZodNumber", (inst, def) => {
		$ZodType.init(inst, def);
		inst._zod.pattern = inst._zod.bag.pattern ?? number$1;
		inst._zod.parse = (payload, _ctx) => {
			if (def.coerce) try {
				payload.value = Number(payload.value);
			} catch (_) {}
			const input = payload.value;
			if (typeof input === "number" && !Number.isNaN(input) && Number.isFinite(input)) return payload;
			const received = typeof input === "number" ? Number.isNaN(input) ? "NaN" : !Number.isFinite(input) ? "Infinity" : void 0 : void 0;
			payload.issues.push({
				expected: "number",
				code: "invalid_type",
				input,
				inst,
				...received ? { received } : {}
			});
			return payload;
		};
	});
	var $ZodBoolean = /*@__PURE__*/ $constructor("$ZodBoolean", (inst, def) => {
		$ZodType.init(inst, def);
		inst._zod.pattern = boolean$1;
		inst._zod.parse = (payload, _ctx) => {
			if (def.coerce) try {
				payload.value = Boolean(payload.value);
			} catch (_) {}
			const input = payload.value;
			if (typeof input === "boolean") return payload;
			payload.issues.push({
				expected: "boolean",
				code: "invalid_type",
				input,
				inst
			});
			return payload;
		};
	});
	function handleArrayResult(result, final, index) {
		if (result.issues.length) final.issues.push(...prefixIssues(index, result.issues));
		final.value[index] = result.value;
	}
	var $ZodArray = /*@__PURE__*/ $constructor("$ZodArray", (inst, def) => {
		$ZodType.init(inst, def);
		inst._zod.parse = (payload, ctx) => {
			const input = payload.value;
			if (!Array.isArray(input)) {
				payload.issues.push({
					expected: "array",
					code: "invalid_type",
					input,
					inst
				});
				return payload;
			}
			payload.value = Array(input.length);
			const proms = [];
			for (let i = 0; i < input.length; i++) {
				const item = input[i];
				const result = def.element._zod.run({
					value: item,
					issues: []
				}, ctx);
				if (result instanceof Promise) proms.push(result.then((result) => handleArrayResult(result, payload, i)));
				else handleArrayResult(result, payload, i);
			}
			if (proms.length) return Promise.all(proms).then(() => payload);
			return payload;
		};
	});
	function handlePropertyResult(result, final, key, input, isOptionalIn, isOptionalOut) {
		const isPresent = key in input;
		if (result.issues.length) {
			if (isOptionalIn && isOptionalOut && !isPresent) return;
			final.issues.push(...prefixIssues(key, result.issues));
		}
		if (!isPresent && !isOptionalIn) {
			if (!result.issues.length) final.issues.push({
				code: "invalid_type",
				expected: "nonoptional",
				input: void 0,
				path: [key]
			});
			return;
		}
		if (result.value === void 0) {
			if (isPresent) final.value[key] = void 0;
		} else final.value[key] = result.value;
	}
	function normalizeDef(def) {
		const keys = Object.keys(def.shape);
		for (const k of keys) if (!def.shape?.[k]?._zod?.traits?.has("$ZodType")) throw new Error(`Invalid element at key "${k}": expected a Zod schema`);
		const okeys = optionalKeys(def.shape);
		return {
			...def,
			keys,
			keySet: new Set(keys),
			numKeys: keys.length,
			optionalKeys: new Set(okeys)
		};
	}
	function handleCatchall(proms, input, payload, ctx, def, inst) {
		const unrecognized = [];
		const keySet = def.keySet;
		const _catchall = def.catchall._zod;
		const t = _catchall.def.type;
		const isOptionalIn = _catchall.optin === "optional";
		const isOptionalOut = _catchall.optout === "optional";
		for (const key in input) {
			if (key === "__proto__") continue;
			if (keySet.has(key)) continue;
			if (t === "never") {
				unrecognized.push(key);
				continue;
			}
			const r = _catchall.run({
				value: input[key],
				issues: []
			}, ctx);
			if (r instanceof Promise) proms.push(r.then((r) => handlePropertyResult(r, payload, key, input, isOptionalIn, isOptionalOut)));
			else handlePropertyResult(r, payload, key, input, isOptionalIn, isOptionalOut);
		}
		if (unrecognized.length) payload.issues.push({
			code: "unrecognized_keys",
			keys: unrecognized,
			input,
			inst
		});
		if (!proms.length) return payload;
		return Promise.all(proms).then(() => {
			return payload;
		});
	}
	var $ZodObject = /*@__PURE__*/ $constructor("$ZodObject", (inst, def) => {
		$ZodType.init(inst, def);
		if (!Object.getOwnPropertyDescriptor(def, "shape")?.get) {
			const sh = def.shape;
			Object.defineProperty(def, "shape", { get: () => {
				const newSh = { ...sh };
				Object.defineProperty(def, "shape", { value: newSh });
				return newSh;
			} });
		}
		const _normalized = cached(() => normalizeDef(def));
		defineLazy(inst._zod, "propValues", () => {
			const shape = def.shape;
			const propValues = {};
			for (const key in shape) {
				const field = shape[key]._zod;
				if (field.values) {
					propValues[key] ?? (propValues[key] = /* @__PURE__ */ new Set());
					for (const v of field.values) propValues[key].add(v);
				}
			}
			return propValues;
		});
		const isObject$2 = isObject;
		const catchall = def.catchall;
		let value;
		inst._zod.parse = (payload, ctx) => {
			value ?? (value = _normalized.value);
			const input = payload.value;
			if (!isObject$2(input)) {
				payload.issues.push({
					expected: "object",
					code: "invalid_type",
					input,
					inst
				});
				return payload;
			}
			payload.value = {};
			const proms = [];
			const shape = value.shape;
			for (const key of value.keys) {
				const el = shape[key];
				const isOptionalIn = el._zod.optin === "optional";
				const isOptionalOut = el._zod.optout === "optional";
				const r = el._zod.run({
					value: input[key],
					issues: []
				}, ctx);
				if (r instanceof Promise) proms.push(r.then((r) => handlePropertyResult(r, payload, key, input, isOptionalIn, isOptionalOut)));
				else handlePropertyResult(r, payload, key, input, isOptionalIn, isOptionalOut);
			}
			if (!catchall) return proms.length ? Promise.all(proms).then(() => payload) : payload;
			return handleCatchall(proms, input, payload, ctx, _normalized.value, inst);
		};
	});
	function handleUnionResults(results, final, inst, ctx) {
		for (const result of results) if (result.issues.length === 0) {
			final.value = result.value;
			return final;
		}
		const nonaborted = results.filter((r) => !aborted(r));
		if (nonaborted.length === 1) {
			final.value = nonaborted[0].value;
			return nonaborted[0];
		}
		final.issues.push({
			code: "invalid_union",
			input: final.value,
			inst,
			errors: results.map((result) => result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
		});
		return final;
	}
	var $ZodUnion = /*@__PURE__*/ $constructor("$ZodUnion", (inst, def) => {
		$ZodType.init(inst, def);
		defineLazy(inst._zod, "optin", () => def.options.some((o) => o._zod.optin === "optional") ? "optional" : void 0);
		defineLazy(inst._zod, "optout", () => def.options.some((o) => o._zod.optout === "optional") ? "optional" : void 0);
		defineLazy(inst._zod, "values", () => {
			if (def.options.every((o) => o._zod.values)) return new Set(def.options.flatMap((option) => Array.from(option._zod.values)));
		});
		defineLazy(inst._zod, "pattern", () => {
			if (def.options.every((o) => o._zod.pattern)) {
				const patterns = def.options.map((o) => o._zod.pattern);
				return new RegExp(`^(${patterns.map((p) => cleanRegex(p.source)).join("|")})$`);
			}
		});
		const first = def.options.length === 1 ? def.options[0]._zod.run : null;
		inst._zod.parse = (payload, ctx) => {
			if (first) return first(payload, ctx);
			let async = false;
			const results = [];
			for (const option of def.options) {
				const result = option._zod.run({
					value: payload.value,
					issues: []
				}, ctx);
				if (result instanceof Promise) {
					results.push(result);
					async = true;
				} else {
					if (result.issues.length === 0) return result;
					results.push(result);
				}
			}
			if (!async) return handleUnionResults(results, payload, inst, ctx);
			return Promise.all(results).then((results) => {
				return handleUnionResults(results, payload, inst, ctx);
			});
		};
	});
	var $ZodRecord = /*@__PURE__*/ $constructor("$ZodRecord", (inst, def) => {
		$ZodType.init(inst, def);
		inst._zod.parse = (payload, ctx) => {
			const input = payload.value;
			if (!isPlainObject(input)) {
				payload.issues.push({
					expected: "record",
					code: "invalid_type",
					input,
					inst
				});
				return payload;
			}
			const proms = [];
			const values = def.keyType._zod.values;
			if (values) {
				payload.value = {};
				const recordKeys = /* @__PURE__ */ new Set();
				for (const key of values) if (typeof key === "string" || typeof key === "number" || typeof key === "symbol") {
					recordKeys.add(typeof key === "number" ? key.toString() : key);
					const keyResult = def.keyType._zod.run({
						value: key,
						issues: []
					}, ctx);
					if (keyResult instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
					if (keyResult.issues.length) {
						payload.issues.push({
							code: "invalid_key",
							origin: "record",
							issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
							input: key,
							path: [key],
							inst
						});
						continue;
					}
					const outKey = keyResult.value;
					const result = def.valueType._zod.run({
						value: input[key],
						issues: []
					}, ctx);
					if (result instanceof Promise) proms.push(result.then((result) => {
						if (result.issues.length) payload.issues.push(...prefixIssues(key, result.issues));
						payload.value[outKey] = result.value;
					}));
					else {
						if (result.issues.length) payload.issues.push(...prefixIssues(key, result.issues));
						payload.value[outKey] = result.value;
					}
				}
				let unrecognized;
				for (const key in input) if (!recordKeys.has(key)) {
					unrecognized = unrecognized ?? [];
					unrecognized.push(key);
				}
				if (unrecognized && unrecognized.length > 0) payload.issues.push({
					code: "unrecognized_keys",
					input,
					inst,
					keys: unrecognized
				});
			} else {
				payload.value = {};
				for (const key of Reflect.ownKeys(input)) {
					if (key === "__proto__") continue;
					if (!Object.prototype.propertyIsEnumerable.call(input, key)) continue;
					let keyResult = def.keyType._zod.run({
						value: key,
						issues: []
					}, ctx);
					if (keyResult instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
					if (typeof key === "string" && number$1.test(key) && keyResult.issues.length) {
						const retryResult = def.keyType._zod.run({
							value: Number(key),
							issues: []
						}, ctx);
						if (retryResult instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
						if (retryResult.issues.length === 0) keyResult = retryResult;
					}
					if (keyResult.issues.length) {
						if (def.mode === "loose") payload.value[key] = input[key];
						else payload.issues.push({
							code: "invalid_key",
							origin: "record",
							issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
							input: key,
							path: [key],
							inst
						});
						continue;
					}
					const result = def.valueType._zod.run({
						value: input[key],
						issues: []
					}, ctx);
					if (result instanceof Promise) proms.push(result.then((result) => {
						if (result.issues.length) payload.issues.push(...prefixIssues(key, result.issues));
						payload.value[keyResult.value] = result.value;
					}));
					else {
						if (result.issues.length) payload.issues.push(...prefixIssues(key, result.issues));
						payload.value[keyResult.value] = result.value;
					}
				}
			}
			if (proms.length) return Promise.all(proms).then(() => payload);
			return payload;
		};
	});
	var $ZodEnum = /*@__PURE__*/ $constructor("$ZodEnum", (inst, def) => {
		$ZodType.init(inst, def);
		const values = getEnumValues(def.entries);
		const valuesSet = new Set(values);
		inst._zod.values = valuesSet;
		inst._zod.pattern = new RegExp(`^(${values.filter((k) => propertyKeyTypes.has(typeof k)).map((o) => typeof o === "string" ? escapeRegex(o) : o.toString()).join("|")})$`);
		inst._zod.parse = (payload, _ctx) => {
			const input = payload.value;
			if (valuesSet.has(input)) return payload;
			payload.issues.push({
				code: "invalid_value",
				values,
				input,
				inst
			});
			return payload;
		};
	});
	function handleOptionalResult(result, input) {
		if (input === void 0 && (result.issues.length || result.fallback)) return {
			issues: [],
			value: void 0
		};
		return result;
	}
	var $ZodOptional = /*@__PURE__*/ $constructor("$ZodOptional", (inst, def) => {
		$ZodType.init(inst, def);
		inst._zod.optin = "optional";
		inst._zod.optout = "optional";
		defineLazy(inst._zod, "values", () => {
			return def.innerType._zod.values ? /* @__PURE__ */ new Set([...def.innerType._zod.values, void 0]) : void 0;
		});
		defineLazy(inst._zod, "pattern", () => {
			const pattern = def.innerType._zod.pattern;
			return pattern ? new RegExp(`^(${cleanRegex(pattern.source)})?$`) : void 0;
		});
		inst._zod.parse = (payload, ctx) => {
			if (def.innerType._zod.optin === "optional") {
				const input = payload.value;
				const result = def.innerType._zod.run(payload, ctx);
				if (result instanceof Promise) return result.then((r) => handleOptionalResult(r, input));
				return handleOptionalResult(result, input);
			}
			if (payload.value === void 0) return payload;
			return def.innerType._zod.run(payload, ctx);
		};
	});
	var $ZodNullable = /*@__PURE__*/ $constructor("$ZodNullable", (inst, def) => {
		$ZodType.init(inst, def);
		defineLazy(inst._zod, "optin", () => def.innerType._zod.optin);
		defineLazy(inst._zod, "optout", () => def.innerType._zod.optout);
		defineLazy(inst._zod, "pattern", () => {
			const pattern = def.innerType._zod.pattern;
			return pattern ? new RegExp(`^(${cleanRegex(pattern.source)}|null)$`) : void 0;
		});
		defineLazy(inst._zod, "values", () => {
			return def.innerType._zod.values ? /* @__PURE__ */ new Set([...def.innerType._zod.values, null]) : void 0;
		});
		inst._zod.parse = (payload, ctx) => {
			if (payload.value === null) return payload;
			return def.innerType._zod.run(payload, ctx);
		};
	});
	var $ZodDefault = /*@__PURE__*/ $constructor("$ZodDefault", (inst, def) => {
		$ZodType.init(inst, def);
		inst._zod.optin = "optional";
		defineLazy(inst._zod, "values", () => def.innerType._zod.values);
		inst._zod.parse = (payload, ctx) => {
			if (ctx.direction === "backward") return def.innerType._zod.run(payload, ctx);
			if (payload.value === void 0) {
				payload.value = def.defaultValue;
				return payload;
			}
			const result = def.innerType._zod.run(payload, ctx);
			if (result instanceof Promise) return result.then((result) => handleDefaultResult(result, def));
			return handleDefaultResult(result, def);
		};
	});
	function handleDefaultResult(payload, def) {
		if (payload.value === void 0) payload.value = def.defaultValue;
		return payload;
	}

// node_modules/.pnpm/zod@4.4.3/node_modules/zod/v4/core/api.js
	// @__NO_SIDE_EFFECTS__
	function _string(Class, params) {
		return new Class({
			type: "string",
			...normalizeParams(params)
		});
	}
	// @__NO_SIDE_EFFECTS__
	function _number(Class, params) {
		return new Class({
			type: "number",
			checks: [],
			...normalizeParams(params)
		});
	}
	// @__NO_SIDE_EFFECTS__
	function _boolean(Class, params) {
		return new Class({
			type: "boolean",
			...normalizeParams(params)
		});
	}

// node_modules/.pnpm/zod@4.4.3/node_modules/zod/v4/mini/schemas.js
	var ZodMiniType = /*@__PURE__*/ $constructor("ZodMiniType", (inst, def) => {
		if (!inst._zod) throw new Error("Uninitialized schema in ZodMiniType.");
		$ZodType.init(inst, def);
		inst.def = def;
		inst.type = def.type;
		inst.parse = (data, params) => parse(inst, data, params, { callee: inst.parse });
		inst.safeParse = (data, params) => safeParse(inst, data, params);
		inst.parseAsync = async (data, params) => parseAsync(inst, data, params, { callee: inst.parseAsync });
		inst.safeParseAsync = async (data, params) => safeParseAsync(inst, data, params);
		inst.check = (...checks) => {
			return inst.clone({
				...def,
				checks: [...def.checks ?? [], ...checks.map((ch) => typeof ch === "function" ? { _zod: {
					check: ch,
					def: { check: "custom" },
					onattach: []
				} } : ch)]
			}, { parent: true });
		};
		inst.with = inst.check;
		inst.clone = (_def, params) => clone(inst, _def, params);
		inst.brand = () => inst;
		inst.register = ((reg, meta) => {
			reg.add(inst, meta);
			return inst;
		});
		inst.apply = (fn) => fn(inst);
	});
	var ZodMiniString = /*@__PURE__*/ $constructor("ZodMiniString", (inst, def) => {
		$ZodString.init(inst, def);
		ZodMiniType.init(inst, def);
	});
	// @__NO_SIDE_EFFECTS__
	function string(params) {
		return _string(ZodMiniString, params);
	}
	var ZodMiniNumber = /*@__PURE__*/ $constructor("ZodMiniNumber", (inst, def) => {
		$ZodNumber.init(inst, def);
		ZodMiniType.init(inst, def);
	});
	// @__NO_SIDE_EFFECTS__
	function number(params) {
		return _number(ZodMiniNumber, params);
	}
	var ZodMiniBoolean = /*@__PURE__*/ $constructor("ZodMiniBoolean", (inst, def) => {
		$ZodBoolean.init(inst, def);
		ZodMiniType.init(inst, def);
	});
	// @__NO_SIDE_EFFECTS__
	function boolean(params) {
		return _boolean(ZodMiniBoolean, params);
	}
	var ZodMiniArray = /*@__PURE__*/ $constructor("ZodMiniArray", (inst, def) => {
		$ZodArray.init(inst, def);
		ZodMiniType.init(inst, def);
	});
	// @__NO_SIDE_EFFECTS__
	function array(element, params) {
		return new ZodMiniArray({
			type: "array",
			element,
			...normalizeParams(params)
		});
	}
	var ZodMiniObject = /*@__PURE__*/ $constructor("ZodMiniObject", (inst, def) => {
		$ZodObject.init(inst, def);
		ZodMiniType.init(inst, def);
		defineLazy(inst, "shape", () => def.shape);
	});
	// @__NO_SIDE_EFFECTS__
	function object(shape, params) {
		const def = {
			type: "object",
			shape: shape ?? {},
			...normalizeParams(params)
		};
		return new ZodMiniObject(def);
	}
	var ZodMiniUnion = /*@__PURE__*/ $constructor("ZodMiniUnion", (inst, def) => {
		$ZodUnion.init(inst, def);
		ZodMiniType.init(inst, def);
	});
	// @__NO_SIDE_EFFECTS__
	function union(options, params) {
		return new ZodMiniUnion({
			type: "union",
			options,
			...normalizeParams(params)
		});
	}
	var ZodMiniRecord = /*@__PURE__*/ $constructor("ZodMiniRecord", (inst, def) => {
		$ZodRecord.init(inst, def);
		ZodMiniType.init(inst, def);
	});
	// @__NO_SIDE_EFFECTS__
	function record(keyType, valueType, params) {
		if (!valueType || !valueType._zod) return new ZodMiniRecord({
			type: "record",
			keyType: /* @__PURE__ */ string(),
			valueType: keyType,
			...normalizeParams(valueType)
		});
		return new ZodMiniRecord({
			type: "record",
			keyType,
			valueType,
			...normalizeParams(params)
		});
	}
	var ZodMiniEnum = /*@__PURE__*/ $constructor("ZodMiniEnum", (inst, def) => {
		$ZodEnum.init(inst, def);
		ZodMiniType.init(inst, def);
		inst.options = Object.values(def.entries);
	});
	// @__NO_SIDE_EFFECTS__
	function _enum(values, params) {
		const entries = Array.isArray(values) ? Object.fromEntries(values.map((v) => [v, v])) : values;
		return new ZodMiniEnum({
			type: "enum",
			entries,
			...normalizeParams(params)
		});
	}
	var ZodMiniOptional = /*@__PURE__*/ $constructor("ZodMiniOptional", (inst, def) => {
		$ZodOptional.init(inst, def);
		ZodMiniType.init(inst, def);
	});
	// @__NO_SIDE_EFFECTS__
	function optional(innerType) {
		return new ZodMiniOptional({
			type: "optional",
			innerType
		});
	}
	var ZodMiniNullable = /*@__PURE__*/ $constructor("ZodMiniNullable", (inst, def) => {
		$ZodNullable.init(inst, def);
		ZodMiniType.init(inst, def);
	});
	// @__NO_SIDE_EFFECTS__
	function nullable(innerType) {
		return new ZodMiniNullable({
			type: "nullable",
			innerType
		});
	}
	var ZodMiniDefault = /*@__PURE__*/ $constructor("ZodMiniDefault", (inst, def) => {
		$ZodDefault.init(inst, def);
		ZodMiniType.init(inst, def);
	});
	// @__NO_SIDE_EFFECTS__
	function _default(innerType, defaultValue) {
		return new ZodMiniDefault({
			type: "default",
			innerType,
			get defaultValue() {
				return typeof defaultValue === "function" ? defaultValue() : shallowClone(defaultValue);
			}
		});
	}

// src/schema/column.ts
	var columnSchema = object({
		"type": _enum(["text", "html"]),
		"label": string(),
		"className": optional(string()),
		"filterable": boolean(),
		"searchable": boolean(),
		"sortable": boolean()
	});

// src/schema/config.ts
	var configSchema = object({
		"ajaxURL": string(),
		"ajaxMethod": _enum(["GET", "POST"]),
		"ajaxHeaders": _default(record(string(), string()), {
			"Content-Type": "application/json",
			"X-Requested-With": "XMLHttpRequest",
			"X-Requested-By": "fetch-table"
		}),
		"debug": _default(boolean(), false),
		"columns": record(string(), columnSchema),
		"elements": optional(object({
			"container": optional(object({
				"container": optional(object({
					"className": optional(string()),
					"querySelector": optional(string()),
					"attributes": optional(record(string(), string()))
				})),
				"header": optional(object({
					"className": optional(string()),
					"querySelector": optional(string()),
					"attributes": optional(record(string(), string()))
				})),
				"footer": optional(object({
					"className": optional(string()),
					"querySelector": optional(string()),
					"attributes": optional(record(string(), string()))
				}))
			})),
			"table": optional(object({
				"table": optional(object({
					"className": optional(string()),
					"attributes": optional(record(string(), string()))
				})),
				"tableHead": optional(object({
					"tableHead": optional(object({
						"className": optional(string()),
						"attributes": optional(record(string(), string()))
					})),
					"tableRow": optional(object({
						"className": optional(string()),
						"attributes": optional(record(string(), string()))
					})),
					"tableCell": optional(object({
						"className": optional(string()),
						"attributes": optional(record(string(), string()))
					}))
				})),
				"tableBody": optional(object({
					"tableBody": optional(object({
						"className": optional(string()),
						"attributes": optional(record(string(), string()))
					})),
					"tableRow": optional(object({
						"className": optional(string()),
						"attributes": optional(record(string(), string()))
					})),
					"tableCell": optional(object({
						"className": optional(string()),
						"attributes": optional(record(string(), string()))
					}))
				})),
				"placeholder": optional(object({
					"className": optional(string()),
					"innerHTML": optional(string()),
					"attributes": optional(record(string(), string()))
				}))
			})),
			"pagination": optional(object({
				"container": optional(object({
					"className": optional(string()),
					"querySelector": optional(string()),
					"attributes": optional(record(string(), string()))
				})),
				"button": optional(object({
					"default": optional(object({
						"className": optional(string()),
						"attributes": optional(record(string(), string()))
					})),
					"active": optional(object({
						"className": optional(string()),
						"attributes": optional(record(string(), string()))
					})),
					"ellipsis": optional(object({
						"className": optional(string()),
						"innerHTML": optional(string()),
						"attributes": optional(record(string(), string()))
					})),
					"previous": optional(object({
						"className": optional(string()),
						"innerHTML": optional(string()),
						"attributes": optional(record(string(), string()))
					})),
					"next": optional(object({
						"className": optional(string()),
						"innerHTML": optional(string()),
						"attributes": optional(record(string(), string()))
					}))
				})),
				"sizeSelector": optional(object({
					"container": optional(object({
						"className": optional(string()),
						"innerHTML": optional(string()),
						"querySelector": optional(string()),
						"attributes": optional(record(string(), string()))
					})),
					"select": optional(object({
						"className": optional(string()),
						"attributes": optional(record(string(), string()))
					})),
					"option": optional(object({
						"className": optional(string()),
						"attributes": optional(record(string(), string()))
					}))
				})),
				"description": optional(object({ "container": optional(object({
					"className": optional(string()),
					"querySelector": optional(string()),
					"attributes": optional(record(string(), string()))
				})) }))
			})),
			"search": optional(object({
				"container": optional(object({
					"className": optional(string()),
					"querySelector": optional(string()),
					"attributes": optional(record(string(), string()))
				})),
				"input": optional(object({
					"className": optional(string()),
					"attributes": optional(record(string(), string()))
				}))
			})),
			"filter": optional(object({
				"container": optional(object({
					"className": optional(string()),
					"querySelector": optional(string()),
					"attributes": optional(record(string(), string()))
				})),
				"item": optional(object({
					"container": optional(object({
						"className": optional(string()),
						"attributes": optional(record(string(), string()))
					})),
					"label": optional(object({
						"className": optional(string()),
						"attributes": optional(record(string(), string()))
					})),
					"select": optional(object({
						"select": optional(object({
							"className": optional(string()),
							"attributes": optional(record(string(), string()))
						})),
						"option": optional(object({
							"className": optional(string()),
							"attributes": optional(record(string(), string()))
						}))
					})),
					"button": optional(object({
						"container": optional(object({
							"className": optional(string()),
							"attributes": optional(record(string(), string()))
						})),
						"button": optional(object({
							"default": optional(object({
								"className": optional(string()),
								"attributes": optional(record(string(), string()))
							})),
							"active": optional(object({
								"className": optional(string()),
								"attributes": optional(record(string(), string()))
							}))
						}))
					}))
				}))
			}))
		})),
		"components": object({
			"search": object({ "active": boolean() }),
			"filter": optional(object({
				"active": boolean(),
				"allLabel": optional(string()),
				"filters": optional(array(object({
					"columnName": string(),
					"label": optional(string()),
					"type": _enum(["button", "select"]),
					"values": array(nullable(string()))
				})))
			})),
			"pagination": object({
				"active": boolean(),
				"pageSize": number(),
				"availableSizes": array(number()),
				"style": _enum(["standard", "simple"]),
				"description": optional(object({
					"active": boolean(),
					"innerHTML": optional(string())
				}))
			})
		})
	});

// src/utils/create-element.ts
	function createElement(tagName, options = {}) {
		const element = document.createElement(tagName);
		Object.entries(options).forEach(([key, value]) => {
			if (value === void 0 || value === null) return;
			if (key === "attributes") Object.entries(value).forEach(([attrKey, attrValue]) => {
				element.setAttribute(attrKey, String(attrValue));
			});
			else if (key in element) element[key] = value;
			else element.setAttribute(key, String(value));
		});
		return element;
	}

// src/utils/select-element.ts
	function selectElement(querySelector) {
		if (querySelector !== null && querySelector !== void 0 && querySelector !== "") return document.querySelector(querySelector);
		return null;
	}

// src/modules/event-dispatcher.ts
	var EventDispatcher = class {
		constructor() {
			this._handlers = {};
		}
		register(event, callback, priority = 1e3) {
			if (!this._handlers[event]) this._handlers[event] = [];
			this._handlers[event].push({
				callback,
				priority
			});
		}
		dispatch(name, data) {
			this._handlers[name]?.sort((a, b) => a.priority - b.priority).forEach((handler) => {
				handler.callback(data);
			});
		}
	};

// src/schema/response.ts
	var responseSchema = object({
		"data": array(array(object({
			"column": string(),
			"className": optional(string()),
			"value": nullable(union([string(), number()]))
		}))),
		"pagination": optional(object({
			"page": number(),
			"pageSize": number(),
			"totalPages": number()
		})),
		"totalRecords": number()
	});

// src/modules/client.ts
	var Client = class {
		constructor(config, eventDispatcher) {
			this._sort = null;
			this._pagination = null;
			this._searchQuery = null;
			this._filter = [];
			this._abortController = null;
			this._config = config;
			this._eventDispatcher = eventDispatcher;
		}
		refresh() {
			if (this._config.debug) console.info("Refreshing data..");
			this._abortController?.abort();
			this._abortController = new AbortController();
			const signal = this._abortController.signal;
			const fetchRequest = this.generateRequest(signal);
			this._eventDispatcher.dispatch("before-data-fetch", fetchRequest);
			this.fetchData(fetchRequest).then((data) => {
				if (!signal.aborted) this._eventDispatcher.dispatch("data-fetch", data);
			}).catch((error) => {
				if (signal.aborted) return;
				if (this._config.debug) console.error(error);
				this._eventDispatcher.dispatch("data-fetch-error", { error });
			}).finally(() => {
				if (!signal.aborted) this._eventDispatcher.dispatch("after-data-fetch");
			});
		}
		get sort() {
			return this._sort;
		}
		set sort(value) {
			this._sort = value;
		}
		get pagination() {
			return this._pagination;
		}
		set pagination(value) {
			this._pagination = value;
		}
		get searchQuery() {
			return this._searchQuery;
		}
		set searchQuery(value) {
			if (this._pagination !== null && (value ?? "") !== (this._searchQuery ?? "")) this._pagination = {
				...this._pagination,
				page: 1
			};
			this._searchQuery = value;
		}
		get filters() {
			return this._filter;
		}
		addFilter(filter, replace = false) {
			if (!Object.entries(this._config.columns).find(([name, column]) => name === filter.columnName)) throw new Error(`Column '${filter.columnName}' does not exist in the table configuration.`);
			if (this._filter.find((f) => f.columnName === filter.columnName)) {
				if (replace) {
					const index = this._filter.findIndex((f) => f.columnName === filter.columnName);
					this._filter.splice(index, 1, filter);
				} else throw new Error(`Filter for column '${filter.columnName}' already exists.`);
			} else this._filter.push(filter);
		}
		removeFilter(columnName) {
			const index = this._filter.findIndex((f) => f.columnName === columnName);
			if (index !== -1) this._filter.splice(index, 1);
		}
		async fetchData(request) {
			const response = await fetch(request);
			if (!response.ok) throw new Error(`Request failed with status ${response.status}`);
			return responseSchema.parse(await response.json());
		}
		generateRequest(signal) {
			const separator = this._config.ajaxURL.includes("?") ? "&" : "?";
			const ajaxURL = this._config.ajaxMethod === "GET" ? this._config.ajaxURL + separator + this.generateURLSearchParams() : this._config.ajaxURL;
			const ajaxBody = this._config.ajaxMethod === "POST" ? JSON.stringify(this.generateRequestBody()) : null;
			return new Request(ajaxURL, {
				method: this._config.ajaxMethod,
				headers: this._config.ajaxHeaders,
				body: ajaxBody,
				signal
			});
		}
		generateRequestBody() {
			let requestBody = {};
			if (this._searchQuery !== null && this._searchQuery !== "") requestBody = {
				...requestBody,
				search: this._searchQuery
			};
			if (this._pagination !== null) requestBody = {
				...requestBody,
				pagination: {
					page: this._pagination.page,
					size: this._pagination.pageSize
				}
			};
			if (this._sort !== null) requestBody = {
				...requestBody,
				sort: {
					column: this._sort.columnName,
					direction: this._sort.direction
				}
			};
			if (this._filter.length > 0) requestBody = {
				...requestBody,
				filter: this._filter
			};
			return requestBody;
		}
		generateURLSearchParams() {
			let params = new URLSearchParams();
			if (this._searchQuery !== null) params.append("search", this._searchQuery);
			if (this._pagination !== null) {
				params.append("pagination[page]", this._pagination.page.toString());
				params.append("pagination[size]", this._pagination.pageSize.toString());
			}
			if (this._sort !== null) {
				params.append("sort[column]", this._sort.columnName);
				params.append("sort[direction]", this._sort.direction);
			}
			if (this._filter.length > 0) for (let i = 0; i < this._filter.length; i++) params.append(`filter[${i}]`, `${this._filter[i].columnName}=${this._filter[i].value}`);
			return params;
		}
	};

// src/components/component.ts
	var Component = class {
		constructor(coreElement, config, eventDispatcher, client) {
			this._isLoading = false;
			this._config = config;
			this._coreElement = coreElement;
			this._eventDispatcher = eventDispatcher;
			this._client = client;
			this._eventDispatcher.register("before-data-fetch", () => this._isLoading = true);
			this._eventDispatcher.register("after-data-fetch", () => this._isLoading = false);
		}
	};

// src/components/table.ts
	var TableComponent = class extends Component {
		constructor(coreElement, config, eventDispatcher, client) {
			super(coreElement, config, eventDispatcher, client);
			this._sort = null;
			this._elements = {
				table: null,
				head: null,
				body: null
			};
			this._eventDispatcher.register("data-fetch", (data) => this.render(data));
			this.init();
		}
		init() {
			if (this._config.debug) console.info("[Table Component] Initializing..");
			this._coreElement.innerHTML = "";
			this._elements.table = createElement("table", {
				className: this._config.elements?.table?.table?.className,
				attributes: this._config.elements?.table?.table?.attributes
			});
			this._elements.head = createElement("thead", {
				className: this._config.elements?.table?.tableHead?.tableHead?.className,
				attributes: this._config.elements?.table?.tableHead?.tableHead?.attributes
			});
			this._elements.body = createElement("tbody", {
				className: this._config.elements?.table?.tableBody?.tableBody?.className,
				attributes: this._config.elements?.table?.tableBody?.tableBody?.attributes
			});
			const columnRowElement = createElement("tr", {
				className: this._config.elements?.table?.tableHead?.tableRow?.className,
				attributes: this._config.elements?.table?.tableHead?.tableRow?.attributes
			});
			for (const [name, column] of Object.entries(this._config.columns)) {
				const columnElement = createElement("th", {
					scope: "col",
					className: column.className || this._config.elements?.table?.tableHead?.tableCell?.className,
					attributes: this._config.elements?.table?.tableHead?.tableCell?.attributes,
					innerHTML: column.label
				});
				if (column.sortable) columnElement.addEventListener("click", () => {
					if (!this._isLoading) {
						if (this._config.debug) console.info(`[Table Component] Sort by the column: ${name}`);
						if (this._sort === null) this._sort = {
							columnName: name,
							direction: "ASC"
						};
						else if (this._sort.columnName === name) this._sort.direction = this._sort.direction === "ASC" ? "DESC" : "ASC";
						else this._sort = {
							columnName: name,
							direction: "ASC"
						};
						this._eventDispatcher.dispatch("sort-change", this._sort);
						this._client.sort = this._sort;
						this._client.refresh();
					}
				});
				columnRowElement.appendChild(columnElement);
			}
			this._elements.head.appendChild(columnRowElement);
			this._elements.table.appendChild(this._elements.head);
			this._elements.table.appendChild(this._elements.body);
			this._coreElement.appendChild(this._elements.table);
		}
		render(data) {
			if (this._config.debug) console.info("[Table Component] Rendering data..");
			if (this._elements.body === null) throw new Error("[Table Component] Body element couldn't be found. First, initialize the component with the init() method");
			this._elements.body.innerHTML = "";
			if (data.data.length === 0) {
				const placeholderElement = createElement("tr", {
					className: this._config.elements?.table?.tableBody?.tableRow?.className,
					attributes: this._config.elements?.table?.tableBody?.tableRow?.attributes
				});
				const placeholderCellElement = createElement("td", {
					colSpan: Object.keys(this._config.columns).length,
					className: this._config.elements?.table?.placeholder?.className || this._config.elements?.table?.tableBody?.tableCell?.className,
					attributes: this._config.elements?.table?.placeholder?.attributes,
					innerHTML: this._config.elements?.table?.placeholder?.innerHTML
				});
				placeholderElement.appendChild(placeholderCellElement);
				this._elements.body?.appendChild(placeholderElement);
			} else data.data.forEach((dataItem) => {
				const rowElement = createElement("tr", {
					className: this._config.elements?.table?.tableBody?.tableRow?.className,
					attributes: this._config.elements?.table?.tableBody?.tableRow?.attributes
				});
				for (const [name, column] of Object.entries(this._config.columns)) {
					const item = dataItem.find(function(item) {
						return item.column === name;
					});
					if (item === void 0) throw new Error(`[Table Component] Column ${name} not found`);
					const columnElement = createElement("td", {
						className: item.className || this._config.elements?.table?.tableBody?.tableCell?.className,
						attributes: this._config.elements?.table?.tableBody?.tableCell?.attributes
					});
					const value = String(item.value ?? "");
					if (column.type === "text") columnElement.innerText = value;
					else if (column.type === "html") columnElement.innerHTML = value;
					rowElement.appendChild(columnElement);
				}
				this._elements.body?.appendChild(rowElement);
			});
		}
	};

// src/components/pagination.ts
	var PaginationComponent = class extends Component {
		constructor(coreElement, config, eventDispatcher, client) {
			super(coreElement, config, eventDispatcher, client);
			this._elements = {
				container: null,
				descriptionContainer: null,
				sizeContainer: null,
				sizeSelect: null
			};
			this._eventDispatcher.register("data-fetch", (data) => this.renderPagination(data));
			this._eventDispatcher.register("data-fetch", (data) => this.renderDescription(data));
			this._eventDispatcher.register("filter-value-change", () => this.resetCurrentPage());
			this.init();
		}
		init() {
			if (this._config.debug) console.info("[Pagination Component] Initializing..");
			this._elements.container = selectElement(this._config.elements?.pagination?.container?.querySelector);
			if (this._elements.container === null) {
				this._elements.container = createElement("nav", {
					className: this._config.elements?.pagination?.container?.className,
					attributes: this._config.elements?.pagination?.container?.attributes,
					ariaLabel: "Pagination"
				});
				this._coreElement.appendChild(this._elements.container);
			}
			this._elements.descriptionContainer = selectElement(this._config.elements?.pagination?.description?.container?.querySelector);
			if (this._elements.descriptionContainer === null) {
				this._elements.descriptionContainer = createElement("div", {
					className: this._config.elements?.pagination?.description?.container?.className,
					attributes: this._config.elements?.pagination?.description?.container?.attributes
				});
				this._coreElement.appendChild(this._elements.descriptionContainer);
			}
			this._elements.sizeContainer = selectElement(this._config.elements?.pagination?.sizeSelector?.container?.querySelector);
			if (this._elements.sizeContainer === null) {
				this._elements.sizeContainer = createElement("div", {
					className: this._config.elements?.pagination?.sizeSelector?.container?.className,
					attributes: this._config.elements?.pagination?.sizeSelector?.container?.attributes
				});
				this._coreElement.appendChild(this._elements.sizeContainer);
			}
			const sizeSelectElement = createElement("select", {
				name: "ft-size-selector",
				className: this._config.elements?.pagination?.sizeSelector?.select?.className,
				attributes: this._config.elements?.pagination?.sizeSelector?.select?.attributes
			});
			this._config.components?.pagination?.availableSizes?.forEach((size) => {
				const optionElement = createElement("option", {
					value: size,
					innerText: size.toString(),
					selected: size === this._client.pagination?.pageSize ? "selected" : null,
					className: this._config.elements?.pagination?.sizeSelector?.option?.className,
					attributes: this._config.elements?.pagination?.sizeSelector?.option?.attributes
				});
				sizeSelectElement.appendChild(optionElement);
			});
			sizeSelectElement.addEventListener("change", () => {
				if (this._config.debug) console.info(`[Pagination Component] Changing page size to ${sizeSelectElement.value}`);
				let pagination = {
					page: 1,
					pageSize: parseInt(sizeSelectElement.value)
				};
				this._eventDispatcher.dispatch("pagination-size-change", pagination);
				this._client.pagination = pagination;
				this._client.refresh();
			});
			this._elements.sizeContainer.innerHTML = this._config.elements?.pagination?.sizeSelector?.container?.innerHTML ?? "";
			this._elements.sizeContainer.appendChild(sizeSelectElement);
		}
		renderPagination(data) {
			if (this._config.debug) console.info("[Pagination Component] Rendering data..");
			if (this._elements.container === null) throw new Error("[Pagination Component] Container element couldn't be found. First, initialize the component with the init() method");
			const paginationData = this.getPaginationData(data);
			this._elements.container.innerText = "";
			const previousButtonElement = createElement("button", {
				className: this._config.elements?.pagination?.button?.previous?.className || this._config.elements?.pagination?.button?.default?.className,
				attributes: this._config.elements?.pagination?.button?.previous?.attributes,
				innerHTML: this._config.elements?.pagination?.button?.previous?.innerHTML,
				disabled: paginationData.page === 1 ? "disabled" : null,
				type: "button"
			});
			previousButtonElement.addEventListener("click", () => {
				if (!this._isLoading) {
					if (paginationData.page > 1) {
						if (this._config.debug) console.info(`[Pagination Component] Moving to the previous page`);
						let pagination = {
							page: paginationData.page - 1,
							pageSize: paginationData.pageSize
						};
						this._eventDispatcher.dispatch("pagination-change", pagination);
						this._client.pagination = pagination;
						this._client.refresh();
					}
				}
			});
			const nextButtonElement = createElement("button", {
				type: "button",
				className: this._config.elements?.pagination?.button?.next?.className || this._config.elements?.pagination?.button?.default?.className,
				attributes: this._config.elements?.pagination?.button?.next?.attributes,
				innerHTML: this._config.elements?.pagination?.button?.next?.innerHTML,
				disabled: paginationData.page === paginationData.totalPages ? "disabled" : null
			});
			nextButtonElement.addEventListener("click", () => {
				if (!this._isLoading) {
					if (paginationData.page < paginationData.totalPages) {
						if (this._config.debug) console.info(`[Pagination Component] Moving to the next page`);
						let pagination = {
							page: paginationData.page + 1,
							pageSize: paginationData.pageSize
						};
						this._eventDispatcher.dispatch("pagination-change", pagination);
						this._client.pagination = pagination;
						this._client.refresh();
					}
				}
			});
			this._elements.container?.appendChild(previousButtonElement);
			if (this._config.components?.pagination?.style !== "simple") {
				const createButtonElement = (pageNumber, isActive = false) => {
					const buttonElement = createElement("button", {
						className: isActive ? this._config.elements?.pagination?.button?.active?.className || this._config.elements?.pagination?.button?.default?.className : this._config.elements?.pagination?.button?.default?.className,
						attributes: isActive ? this._config.elements?.pagination?.button?.active?.attributes : this._config.elements?.pagination?.button?.default?.attributes,
						innerText: pageNumber.toString(),
						type: "button"
					});
					buttonElement.addEventListener("click", () => {
						if (!this._isLoading) {
							if (this._config.debug) console.info(`[Pagination Component] Moving to page number: ${pageNumber}`);
							let pagination = {
								page: pageNumber,
								pageSize: paginationData.pageSize
							};
							this._eventDispatcher.dispatch("pagination-change", pagination);
							this._client.pagination = {
								page: pageNumber,
								pageSize: paginationData.pageSize
							};
							this._client.refresh();
						}
					});
					return buttonElement;
				};
				const createEllipsisElement = () => {
					return createElement("span", {
						className: this._config.elements?.pagination?.button?.ellipsis?.className || this._config.elements?.pagination?.button?.default?.className,
						attributes: this._config.elements?.pagination?.button?.ellipsis?.attributes,
						innerHTML: this._config.elements?.pagination?.button?.ellipsis?.innerHTML || ".."
					});
				};
				const firstButtonElement = createButtonElement(1, 1 === paginationData.page);
				this._elements.container?.appendChild(firstButtonElement);
				let rangeStart = paginationData.page - 1;
				let rangeEnd = paginationData.page + 1;
				if (paginationData.page < 5) {
					rangeStart = 2;
					rangeEnd = Math.min(5, paginationData.totalPages - 1);
				} else if (paginationData.page > paginationData.totalPages - 4) {
					rangeStart = Math.max(paginationData.totalPages - 4, 2);
					rangeEnd = paginationData.totalPages - 1;
				}
				if (rangeStart > 2) this._elements.container?.appendChild(createEllipsisElement());
				for (let i = rangeStart; i <= rangeEnd; i++) this._elements.container?.appendChild(createButtonElement(i, i === paginationData.page));
				if (rangeEnd < paginationData.totalPages - 1) this._elements.container?.appendChild(createEllipsisElement());
				if (paginationData.totalPages > 1) {
					const lastButton = createButtonElement(paginationData.totalPages, paginationData.totalPages === paginationData.page);
					this._elements.container?.appendChild(lastButton);
				}
			}
			this._elements.container?.appendChild(nextButtonElement);
		}
		renderDescription(data) {
			if (this._config.debug) console.info("[Pagination Component] Rendering data..");
			if (this._elements.descriptionContainer === null) throw new Error("[Pagination Component] Description container element couldn't be found. First, initialize the component with the init() method");
			if (this._config.components.pagination.description?.active === true) {
				const paginationData = this.getPaginationData(data);
				let description = this._config.components.pagination.description?.innerHTML ?? "Showing _START_ - _END_ of _TOTAL_ entries (Page _PAGE_CURRENT_ of _PAGE_TOTAL_)";
				description = description.replace("_START_", String(paginationData.page * paginationData.pageSize - paginationData.pageSize + 1));
				description = description.replace("_END_", String(Math.min(paginationData.page * paginationData.pageSize, data.totalRecords)));
				description = description.replace("_TOTAL_", String(data.totalRecords));
				description = description.replace("_PAGE_CURRENT_", String(paginationData.page));
				description = description.replace("_PAGE_TOTAL_", String(paginationData.totalPages));
				this._elements.descriptionContainer.innerHTML = description;
			}
		}
		getPaginationData(data) {
			if (data.pagination === void 0) throw new Error("[Pagination Component] Pagination data is missing. Please check your API response");
			return data.pagination;
		}
		resetCurrentPage() {
			let paginationData = this._client.pagination;
			if (paginationData !== null) this._client.pagination = {
				page: 1,
				pageSize: paginationData.pageSize
			};
		}
	};

// src/components/search.ts
	var SearchComponent = class extends Component {
		constructor(coreElement, config, eventDispatcher, client) {
			super(coreElement, config, eventDispatcher, client);
			this.init();
		}
		init() {
			if (this._config.debug) console.info("[Search Component] Initializing..");
			let containerElement = selectElement(this._config.elements?.search?.container?.querySelector);
			if (containerElement === null) {
				containerElement = createElement("div", {
					className: this._config.elements?.search?.container?.className,
					attributes: this._config.elements?.search?.container?.attributes
				});
				this._coreElement.appendChild(containerElement);
			}
			const inputElement = createElement("input", {
				type: "text",
				className: this._config.elements?.search?.input?.className,
				attributes: this._config.elements?.search?.input?.attributes
			});
			containerElement.appendChild(inputElement);
			let inputTimeout = null;
			inputElement.addEventListener("keyup", () => {
				clearTimeout(inputTimeout);
				inputTimeout = setTimeout(() => {
					if (this._config.debug) console.info(`[Search Component] Searching for "${inputElement.value}"`);
					let searchQuery = inputElement.value;
					this._eventDispatcher.dispatch("search-change", searchQuery);
					this._client.searchQuery = searchQuery;
					this._client.refresh();
				}, 500);
			});
		}
	};

// src/components/filter.ts
	var FilterComponent = class extends Component {
		constructor(coreElement, config, eventDispatcher, client) {
			super(coreElement, config, eventDispatcher, client);
			this.init();
		}
		init() {
			if (this._config.debug) console.info("[Filter Component] Initializing..");
			let containerElement = selectElement(this._config.elements?.filter?.container?.querySelector);
			if (containerElement === null) {
				containerElement = createElement("div", {
					className: this._config.elements?.filter?.container?.className,
					attributes: this._config.elements?.filter?.container?.attributes
				});
				this._coreElement.appendChild(containerElement);
			}
			if (this._config.components.filter?.filters !== void 0) this._config.components.filter?.filters.forEach((filter) => {
				const isFilterable = (columnName) => {
					for (const [name, column] of Object.entries(this._config.columns)) if (name === columnName) return column.filterable;
					return false;
				};
				if (isFilterable(filter.columnName)) {
					const filterContainerElement = createElement("div", {
						className: this._config.elements?.filter?.item?.container?.className,
						attributes: this._config.elements?.filter?.item?.container?.attributes
					});
					filterContainerElement.appendChild(createElement("span", {
						innerHTML: filter.label ?? filter.columnName,
						className: this._config.elements?.filter?.item?.label?.className,
						attributes: this._config.elements?.filter?.item?.label?.attributes
					}));
					if (filter.type === "select") {
						const filterElement = createElement("select", {
							name: `ft-filter-${filter.columnName}`,
							className: this._config.elements?.filter?.item?.select?.select?.className,
							attributes: this._config.elements?.filter?.item?.select?.select?.attributes
						});
						if (!filter.values.includes(null)) filter.values.unshift(null);
						filter.values.forEach((value) => {
							filterElement.appendChild(createElement("option", {
								value: value ? value : "ALL",
								innerText: value ? value : this._config.components.filter?.allLabel,
								className: this._config.elements?.filter?.item?.select?.option?.className,
								attributes: this._config.elements?.filter?.item?.select?.option?.attributes
							}));
						});
						filterElement.addEventListener("change", () => {
							if (this._config.debug) console.info(`[Filter Component] Changing filter value of column ${filter.columnName} to ${filterElement.value}`);
							if (filterElement.value === "ALL") {
								this._eventDispatcher.dispatch("filter-value-change", null);
								this._client.removeFilter(filter.columnName);
							} else {
								const currentFilter = {
									columnName: filter.columnName,
									value: filterElement.value
								};
								this._eventDispatcher.dispatch("filter-value-change", currentFilter);
								this._client.addFilter(currentFilter, true);
							}
							this._client.refresh();
						});
						filterContainerElement.appendChild(filterElement);
					} else {
						const filterElement = createElement("div", {
							className: this._config.elements?.filter?.item?.button?.container?.className,
							attributes: this._config.elements?.filter?.item?.button?.container?.attributes
						});
						if (!filter.values.includes(null)) filter.values.unshift(null);
						filter.values.forEach((value) => {
							const buttonElement = createElement("button", {
								type: "button",
								innerText: value ? value : this._config.components.filter?.allLabel,
								className: value === null ? this._config.elements?.filter?.item?.button?.button?.active?.className : this._config.elements?.filter?.item?.button?.button?.default?.className,
								attributes: value === null ? this._config.elements?.filter?.item?.button?.button?.active?.attributes : this._config.elements?.filter?.item?.button?.button?.default?.attributes
							});
							buttonElement.addEventListener("click", () => {
								if (!this._isLoading) {
									if (this._config.debug) console.info(`[Filter Component] Changing filter value of column ${filter.columnName} to ${value}`);
									filterElement.querySelectorAll("button").forEach((button) => {
										button.className = this._config.elements?.filter?.item?.button?.button?.default?.className ?? "";
										Object.keys(this._config.elements?.filter?.item?.button?.button?.active?.attributes ?? {}).forEach((key) => {
											button.removeAttribute(key);
										});
										Object.entries(this._config.elements?.filter?.item?.button?.button?.default?.attributes ?? {}).forEach(([key, value]) => {
											button.setAttribute(key, value);
										});
									});
									buttonElement.className = this._config.elements?.filter?.item?.button?.button?.active?.className ?? "";
									Object.keys(this._config.elements?.filter?.item?.button?.button?.default?.attributes ?? {}).forEach((key) => {
										buttonElement.removeAttribute(key);
									});
									Object.entries(this._config.elements?.filter?.item?.button?.button?.active?.attributes ?? {}).forEach(([key, value]) => {
										buttonElement.setAttribute(key, value);
									});
									if (value === null) {
										this._eventDispatcher.dispatch("filter-value-change", null);
										this._client.removeFilter(filter.columnName);
										this._client.refresh();
									} else {
										const currentFilter = {
											columnName: filter.columnName,
											value
										};
										this._eventDispatcher.dispatch("filter-value-change", currentFilter);
										this._client.addFilter(currentFilter, true);
										this._client.refresh();
									}
								}
							});
							filterElement.appendChild(buttonElement);
						});
						filterContainerElement.appendChild(filterElement);
					}
					containerElement.appendChild(filterContainerElement);
				}
			});
		}
	};

// src/index.ts
	var FetchTable = class {
		constructor(elementSelector, config) {
			this._components = {
				table: null,
				pagination: null,
				search: null,
				filter: null
			};
			this._config = this.validateConfig(config);
			this._coreElement = document.querySelector(elementSelector);
			if (!this._coreElement) throw new Error("Container element couldn't be found.");
			this._coreElement.innerHTML = "";
			let headerContainerElement = selectElement(this._config.elements?.container?.header?.querySelector);
			if (headerContainerElement === null) {
				headerContainerElement = createElement("div", {
					className: this._config.elements?.container?.header?.className,
					attributes: this._config.elements?.container?.header?.attributes
				});
				this._coreElement.appendChild(headerContainerElement);
			}
			let containerElement = selectElement(this._config.elements?.container?.container?.querySelector);
			if (containerElement === null) {
				containerElement = createElement("div", {
					className: this._config.elements?.container?.container?.className,
					attributes: this._config.elements?.container?.container?.attributes
				});
				this._coreElement.appendChild(containerElement);
			}
			let footerContainerElement = selectElement(this._config.elements?.container?.footer?.querySelector);
			if (footerContainerElement === null) {
				footerContainerElement = createElement("div", {
					className: this._config.elements?.container?.footer?.className,
					attributes: this._config.elements?.container?.footer?.attributes
				});
				this._coreElement.appendChild(footerContainerElement);
			}
			this._eventDispatcher = new EventDispatcher();
			this._client = new Client(this._config, this._eventDispatcher);
			this._components.table = new TableComponent(containerElement, this._config, this._eventDispatcher, this._client);
			if (this._config.components?.search?.active) this._components.search = new SearchComponent(headerContainerElement, this._config, this._eventDispatcher, this._client);
			if (this._config.components?.filter?.active) this._components.filter = new FilterComponent(headerContainerElement, this._config, this._eventDispatcher, this._client);
			if (this._config.components?.pagination?.active) {
				this._client.pagination = {
					page: 1,
					pageSize: this._config.components.pagination.pageSize
				};
				this._components.pagination = new PaginationComponent(footerContainerElement, this._config, this._eventDispatcher, this._client);
			}
		}
		on(event, callback) {
			this._eventDispatcher.register(event, callback, 1e3);
		}
		get config() {
			return this._config;
		}
		get eventDispatcher() {
			return this._eventDispatcher;
		}
		get client() {
			return this._client;
		}
		refreshData() {
			this._client.refresh();
		}
		validateConfig(config) {
			const configParse = configSchema.safeParse(config);
			if (configParse.success) return configParse.data;
			throw new Error(`Exception while config validation: ${configParse.error.message}`);
		}
	};

return FetchTable;
});