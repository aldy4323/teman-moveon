globalThis.__nitro_main__ = import.meta.url;
import { n as HTTPError, r as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { t as HookableCore } from "./_libs/hookable.mjs";
import { r as FastResponse } from "./_libs/h3-v2+rou3+srvx.mjs";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/favicon.ico": {
		"type": "image/vnd.microsoft.icon",
		"etag": "\"4f95-3RXc3p2mhEAs1WBwaIvE0Y0uu0Y\"",
		"mtime": "2026-08-12T14:14:15.599Z",
		"size": 20373,
		"path": "../public/favicon.ico"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"a0-CKGXSIe7TSsqDTmGm/nY1t/o5d0\"",
		"mtime": "2026-08-12T14:14:15.598Z",
		"size": 160,
		"path": "../public/robots.txt"
	},
	"/assets/AudioPlayer-YqRaDtlz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f9a-FLIy1DQut8TgpE8fCrwWGR2rCsA\"",
		"mtime": "2026-08-12T14:14:14.602Z",
		"size": 3994,
		"path": "../public/assets/AudioPlayer-YqRaDtlz.js"
	},
	"/assets/BreathingWidget-D6MjvOhP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1833-5R84rnGMk64456rb7yXrEeQmAGY\"",
		"mtime": "2026-08-12T14:14:14.602Z",
		"size": 6195,
		"path": "../public/assets/BreathingWidget-D6MjvOhP.js"
	},
	"/logo.png": {
		"type": "image/png",
		"etag": "\"295d5-cRO7sN0FM2HE0cPE8kFvur7vY8Q\"",
		"mtime": "2026-08-12T14:14:15.600Z",
		"size": 169429,
		"path": "../public/logo.png"
	},
	"/assets/ResetPinModal-B7pzn9l9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"454f-Enq3drlnNowDpjg9pV7fYbfhff0\"",
		"mtime": "2026-08-12T14:14:14.602Z",
		"size": 17743,
		"path": "../public/assets/ResetPinModal-B7pzn9l9.js"
	},
	"/assets/ai-session-store-DO-OIubA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4193-kqWd1Mqkh8niab9re1kbvwdezBI\"",
		"mtime": "2026-08-12T14:14:14.602Z",
		"size": 16787,
		"path": "../public/assets/ai-session-store-DO-OIubA.js"
	},
	"/assets/app-Bu5C7X_c.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"50a0-uAA0sJzzT4edNUcnvnWPpTNCer0\"",
		"mtime": "2026-08-12T14:14:14.602Z",
		"size": 20640,
		"path": "../public/assets/app-Bu5C7X_c.js"
	},
	"/assets/arrow-left-BWlXRFGt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a5-0bc9Hb6XJ4Tsz9psmwCDSkK3/+U\"",
		"mtime": "2026-08-12T14:14:14.602Z",
		"size": 165,
		"path": "../public/assets/arrow-left-BWlXRFGt.js"
	},
	"/assets/arrow-right-B000qzD7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a5-WDoeJ+YGZf3j+Rvx96/HJ56oCP4\"",
		"mtime": "2026-08-12T14:14:14.602Z",
		"size": 165,
		"path": "../public/assets/arrow-right-B000qzD7.js"
	},
	"/assets/book-open-B0l3o8hd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"117-yQsLTbaeYteacGQ1nK1dtbNIBPM\"",
		"mtime": "2026-08-12T14:14:14.603Z",
		"size": 279,
		"path": "../public/assets/book-open-B0l3o8hd.js"
	},
	"/assets/check-BnJOJXVG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7c-KPh4YOqa21sT0cNWGXBffWNJl0w\"",
		"mtime": "2026-08-12T14:14:14.603Z",
		"size": 124,
		"path": "../public/assets/check-BnJOJXVG.js"
	},
	"/assets/chevron-right-dNptVPsP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"82-gK8EO/P5jQa6o+83tTwOA6nPilg\"",
		"mtime": "2026-08-12T14:14:14.603Z",
		"size": 130,
		"path": "../public/assets/chevron-right-dNptVPsP.js"
	},
	"/assets/admin-DpxGUnby.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"31593-i2NHSSJ/eCzWUMekqHSZF0HjfJ4\"",
		"mtime": "2026-08-12T14:14:14.602Z",
		"size": 202131,
		"path": "../public/assets/admin-DpxGUnby.js"
	},
	"/assets/circle-question-mark-DleB3loL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f8-KPSDB+vMtVM6l1BMBHbvBCYex6w\"",
		"mtime": "2026-08-12T14:14:14.603Z",
		"size": 248,
		"path": "../public/assets/circle-question-mark-DleB3loL.js"
	},
	"/assets/circle-x-C8Dr-90j.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"194-DVg+Kau/eDwCcJuChz/h/ByIhEc\"",
		"mtime": "2026-08-12T14:14:14.603Z",
		"size": 404,
		"path": "../public/assets/circle-x-C8Dr-90j.js"
	},
	"/assets/communityNotifications-D_BM1GNa.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"99b-TIqv/TWuXOTYt5IvbH2kfIh+51U\"",
		"mtime": "2026-08-12T14:14:14.603Z",
		"size": 2459,
		"path": "../public/assets/communityNotifications-D_BM1GNa.js"
	},
	"/assets/compass-DfPDCiUc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fb-pl9z8PgVDpfE/FrK6At4l6pEfyQ\"",
		"mtime": "2026-08-12T14:14:14.603Z",
		"size": 251,
		"path": "../public/assets/compass-DfPDCiUc.js"
	},
	"/assets/createLucideIcon-Hwyk2efe.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"25d7-wVLcdKoJ+3VDEaxrHI8mxA7S7x4\"",
		"mtime": "2026-08-12T14:14:14.603Z",
		"size": 9687,
		"path": "../public/assets/createLucideIcon-Hwyk2efe.js"
	},
	"/assets/crown-Dxxclq99.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"16a-qNOJbQps/phrUQnqc2wyNui0pUQ\"",
		"mtime": "2026-08-12T14:14:14.603Z",
		"size": 362,
		"path": "../public/assets/crown-Dxxclq99.js"
	},
	"/assets/discovery-CiVOzcRM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1ace-284lHVf0SjwcvA5JPejbkRD9vNs\"",
		"mtime": "2026-08-12T14:14:14.603Z",
		"size": 6862,
		"path": "../public/assets/discovery-CiVOzcRM.js"
	},
	"/assets/discovery-LvLyrrDL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4ef4-gXXT2T2xq0x72Npl3oWXKxFLjHk\"",
		"mtime": "2026-08-12T14:14:14.603Z",
		"size": 20212,
		"path": "../public/assets/discovery-LvLyrrDL.js"
	},
	"/assets/dist-Zz76SCYp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1c83-nUBWze3d31Y8aSiTmFl7sYHXqPE\"",
		"mtime": "2026-08-12T14:14:14.603Z",
		"size": 7299,
		"path": "../public/assets/dist-Zz76SCYp.js"
	},
	"/assets/dist-BIZ3Ty8J.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8d03-fNp+ixCKMBKWQHGpeO8G1jkLZO8\"",
		"mtime": "2026-08-12T14:14:14.603Z",
		"size": 36099,
		"path": "../public/assets/dist-BIZ3Ty8J.js"
	},
	"/assets/auth-0sxpTur1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"26ab-sOMWEbU1aVpq+e//dzO3h53xGKw\"",
		"mtime": "2026-08-12T14:14:14.603Z",
		"size": 9899,
		"path": "../public/assets/auth-0sxpTur1.js"
	},
	"/assets/external-link-B7eyTaMa.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fb-ey692UIcYpgVsOH27UVhULuoC80\"",
		"mtime": "2026-08-12T14:14:14.603Z",
		"size": 251,
		"path": "../public/assets/external-link-B7eyTaMa.js"
	},
	"/assets/eye-blvELMC2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"100-CPhkYKXDGJn1mjTBSrMJlO+nZGA\"",
		"mtime": "2026-08-12T14:14:14.603Z",
		"size": 256,
		"path": "../public/assets/eye-blvELMC2.js"
	},
	"/assets/healing-CNxH9Ti3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2655-IYKKrArqZbBooMXbVWbqCyRzUKc\"",
		"mtime": "2026-08-12T14:14:14.603Z",
		"size": 9813,
		"path": "../public/assets/healing-CNxH9Ti3.js"
	},
	"/assets/jurnal-r_VQfg1p.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4d6b-ZEZ69JA5lUpZX5j92Qd+lWbgUR8\"",
		"mtime": "2026-08-12T14:14:14.603Z",
		"size": 19819,
		"path": "../public/assets/jurnal-r_VQfg1p.js"
	},
	"/assets/headphones-IXO1rGyW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ed-Qnx1t69OhbsiNlGiE8CTpi0z7Uk\"",
		"mtime": "2026-08-12T14:14:14.603Z",
		"size": 237,
		"path": "../public/assets/headphones-IXO1rGyW.js"
	},
	"/assets/life-buoy-B7J7QLFd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"17d-GBawYNOMN204esaiYy8P53pQ8AA\"",
		"mtime": "2026-08-12T14:14:14.604Z",
		"size": 381,
		"path": "../public/assets/life-buoy-B7J7QLFd.js"
	},
	"/assets/key-round-B5gOzch4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"163-UEhCbz5IUZio3EV+eIEtU8wHbeI\"",
		"mtime": "2026-08-12T14:14:14.604Z",
		"size": 355,
		"path": "../public/assets/key-round-B5gOzch4.js"
	},
	"/assets/konsultasi-ai-tpGY9Q7U.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a8b5-OwGmAXYtv/+3HWCmWN4H7Ga69pM\"",
		"mtime": "2026-08-12T14:14:14.604Z",
		"size": 43189,
		"path": "../public/assets/konsultasi-ai-tpGY9Q7U.js"
	},
	"/assets/loader-circle-C4FT2iVS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-s5POEhUr9fFU+PjRNAfdiiKjpkY\"",
		"mtime": "2026-08-12T14:14:14.604Z",
		"size": 144,
		"path": "../public/assets/loader-circle-C4FT2iVS.js"
	},
	"/assets/label-CctA7BOi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"460-4gtuFtnvJcIRIAf6ONaStwfN3SU\"",
		"mtime": "2026-08-12T14:14:14.604Z",
		"size": 1120,
		"path": "../public/assets/label-CctA7BOi.js"
	},
	"/assets/notebook-pen-2bCRPOli.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1dc-B5o2B7pZKp1QvXI4M7VBTeqPMzg\"",
		"mtime": "2026-08-12T14:14:14.604Z",
		"size": 476,
		"path": "../public/assets/notebook-pen-2bCRPOli.js"
	},
	"/assets/message-square-DdK-hctj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e9-23fNypCKRZkT0NpYKG6GlfLJF0g\"",
		"mtime": "2026-08-12T14:14:14.604Z",
		"size": 233,
		"path": "../public/assets/message-square-DdK-hctj.js"
	},
	"/assets/party-popper-Bbjfbz5F.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2da-/IlqJ+JmnCoJOFRC/jpdyY7y1Wg\"",
		"mtime": "2026-08-12T14:14:14.604Z",
		"size": 730,
		"path": "../public/assets/party-popper-Bbjfbz5F.js"
	},
	"/assets/pin-D0Vdrr_Q.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"24e-IZfACafjza596QOkwqkr98w/Z3o\"",
		"mtime": "2026-08-12T14:14:14.604Z",
		"size": 590,
		"path": "../public/assets/pin-D0Vdrr_Q.js"
	},
	"/assets/pengaturan-8zRKyHfn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6328-FePJCmr4R3XyiVbTliw9gX9vnls\"",
		"mtime": "2026-08-12T14:14:14.604Z",
		"size": 25384,
		"path": "../public/assets/pengaturan-8zRKyHfn.js"
	},
	"/assets/refresh-cw-fjql3jb7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"141-pjOZy36Mu3oMI+8rH3YIGxHdiz0\"",
		"mtime": "2026-08-12T14:14:14.604Z",
		"size": 321,
		"path": "../public/assets/refresh-cw-fjql3jb7.js"
	},
	"/assets/reset-password-BqaefERa.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"15db-L5y74wVrlA/q5OaoWAqVXWHOTW8\"",
		"mtime": "2026-08-12T14:14:14.604Z",
		"size": 5595,
		"path": "../public/assets/reset-password-BqaefERa.js"
	},
	"/assets/play-BQ8fCbkn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"be-+ShdPlSMTZUzD7V9rgJJf2SAKzk\"",
		"mtime": "2026-08-12T14:14:14.604Z",
		"size": 190,
		"path": "../public/assets/play-BQ8fCbkn.js"
	},
	"/assets/rotate-ccw-BLJG_6UH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c8-JbMGZ0bd7gq/ektKaCnV+Y0QbNo\"",
		"mtime": "2026-08-12T14:14:14.604Z",
		"size": 200,
		"path": "../public/assets/rotate-ccw-BLJG_6UH.js"
	},
	"/assets/route-Bgz3Aq-X.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"41b4-61wiY89mnCW+twU6UOh3wMGqTV4\"",
		"mtime": "2026-08-12T14:14:14.604Z",
		"size": 16820,
		"path": "../public/assets/route-Bgz3Aq-X.js"
	},
	"/assets/routes-BKRnuGHq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6f53-DGLLGSIxXHzI6EvRf+qar1tJt0c\"",
		"mtime": "2026-08-12T14:14:14.605Z",
		"size": 28499,
		"path": "../public/assets/routes-BKRnuGHq.js"
	},
	"/assets/sos-8tSIF61I.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1402-wnKWvVoCW3BmEjFazlXZJToj4E8\"",
		"mtime": "2026-08-12T14:14:14.605Z",
		"size": 5122,
		"path": "../public/assets/sos-8tSIF61I.js"
	},
	"/assets/star-BgJePPMu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2ac-Twul2evHbLrCY99W9cnu9C4NWCM\"",
		"mtime": "2026-08-12T14:14:14.605Z",
		"size": 684,
		"path": "../public/assets/star-BgJePPMu.js"
	},
	"/assets/shield-Gqk53Nmy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"110-oJf+GWUVpqecmEfeXX1wac6SHfM\"",
		"mtime": "2026-08-12T14:14:14.605Z",
		"size": 272,
		"path": "../public/assets/shield-Gqk53Nmy.js"
	},
	"/assets/index-ChfKQOko.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10606c-mLaE6LWaXF0HWoCZi/GdO0VwCr0\"",
		"mtime": "2026-08-12T14:14:14.602Z",
		"size": 1073260,
		"path": "../public/assets/index-ChfKQOko.js"
	},
	"/assets/styles-Cg3il_PU.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"28730-TyrijxN3HuWG0++JM03wV2Lswn4\"",
		"mtime": "2026-08-12T14:14:14.606Z",
		"size": 165680,
		"path": "../public/assets/styles-Cg3il_PU.css"
	},
	"/assets/tabs-N-9gfGjw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d1b-16Rm2cTKlDspxx4hoX1k5wqxqZc\"",
		"mtime": "2026-08-12T14:14:14.605Z",
		"size": 7451,
		"path": "../public/assets/tabs-N-9gfGjw.js"
	},
	"/assets/tag-Dgtbnv-p.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e0-i6lV4TbtYS4nSBcPKE4QT3wzLp8\"",
		"mtime": "2026-08-12T14:14:14.605Z",
		"size": 480,
		"path": "../public/assets/tag-Dgtbnv-p.js"
	},
	"/assets/trash-2-bOpE0M4H.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1ac-kVHKfbPGPO9pvJFLaBCUS8DUNsE\"",
		"mtime": "2026-08-12T14:14:14.605Z",
		"size": 428,
		"path": "../public/assets/trash-2-bOpE0M4H.js"
	},
	"/assets/triangle-alert-GrhbFs6H.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1ba-OUXcMsCKO/2WdMvtZZD74S3z3HI\"",
		"mtime": "2026-08-12T14:14:14.605Z",
		"size": 442,
		"path": "../public/assets/triangle-alert-GrhbFs6H.js"
	},
	"/assets/trending-down-CArR8jcM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b2-DLslzhvPG/YIcwdGeUqGUYUs/LI\"",
		"mtime": "2026-08-12T14:14:14.605Z",
		"size": 178,
		"path": "../public/assets/trending-down-CArR8jcM.js"
	},
	"/assets/types-DKSnJpxg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"dbdb-l3DXiPvS27ZIemys6aF3peFqnFI\"",
		"mtime": "2026-08-12T14:14:14.605Z",
		"size": 56283,
		"path": "../public/assets/types-DKSnJpxg.js"
	},
	"/assets/volume-2-DnZpziyV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"186-RtQ3+zVpy+N6FCkv1lTOiDOPujE\"",
		"mtime": "2026-08-12T14:14:14.605Z",
		"size": 390,
		"path": "../public/assets/volume-2-DnZpziyV.js"
	},
	"/assets/zap-CKEs5U63.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"106-8wcVOViyPUcNjw6LOwAxKKD5oRY\"",
		"mtime": "2026-08-12T14:14:14.605Z",
		"size": 262,
		"path": "../public/assets/zap-CKEs5U63.js"
	},
	"/assets/upgrade-B7FM_NuG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4670-1V7ekElKgkED7PcExObHy12gz+Q\"",
		"mtime": "2026-08-12T14:14:14.605Z",
		"size": 18032,
		"path": "../public/assets/upgrade-B7FM_NuG.js"
	}
};
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy__xDWnO = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy__xDWnO
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
[].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new FastResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function useNitroHooks() {
	const nitroApp = useNitroApp();
	const hooks = nitroApp.hooks;
	if (hooks) return hooks;
	return nitroApp.hooks = new HookableCore();
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/_module-handler.mjs
function createHandler(hooks) {
	const nitroApp = useNitroApp();
	const nitroHooks = useNitroHooks();
	return {
		async fetch(request, env, context) {
			globalThis.__env__ = env;
			augmentReq(request, {
				env,
				context
			});
			const ctxExt = {};
			const url = new URL(request.url);
			if (hooks.fetch) {
				const res = await hooks.fetch(request, env, context, url, ctxExt);
				if (res) return res;
			}
			return await nitroApp.fetch(request);
		},
		scheduled(controller, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:scheduled", {
				controller,
				env,
				context
			}) || Promise.resolve());
		},
		email(message, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:email", {
				message,
				event: message,
				env,
				context
			}) || Promise.resolve());
		},
		queue(batch, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:queue", {
				batch,
				event: batch,
				env,
				context
			}) || Promise.resolve());
		},
		tail(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:tail", {
				traces,
				env,
				context
			}) || Promise.resolve());
		},
		trace(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:trace", {
				traces,
				env,
				context
			}) || Promise.resolve());
		}
	};
}
function augmentReq(cfReq, ctx) {
	const req = cfReq;
	req.ip = cfReq.headers.get("cf-connecting-ip") || void 0;
	req.runtime ??= { name: "cloudflare" };
	req.runtime.cloudflare = {
		...req.runtime.cloudflare,
		...ctx
	};
	req.waitUntil = ctx.context?.waitUntil.bind(ctx.context);
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/cloudflare-module.mjs
var cloudflare_module_default = createHandler({ fetch(cfRequest, env, context, url) {
	if (env.ASSETS && isPublicAssetURL(url.pathname)) return env.ASSETS.fetch(cfRequest);
} });
//#endregion
export { cloudflare_module_default as default };
