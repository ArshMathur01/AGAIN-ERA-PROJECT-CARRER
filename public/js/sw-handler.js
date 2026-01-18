// Again Wise - Service Worker Shield (V3 - Ultimate)
// Definitively prevents "InvalidStateError" in restricted environments (Webviews, Iframes)

(function () {
    'use strict';

    const LOG_PREFIX = '%c🛡️ SW Shield:';
    const LOG_STYLE = 'color: #00f3ff; font-weight: bold;';

    // 1. The Ultimate Mock Object
    const noop = () => Promise.resolve();
    const mockReg = {
        installing: null, waiting: null, active: null, scope: '/',
        updateViaCache: 'imports', addEventListener: () => { },
        removeEventListener: () => { }, dispatchEvent: () => true,
        unregister: () => Promise.resolve(true), update: noop,
        showNotification: noop, ready: new Promise(() => { })
    };

    const swMock = {
        register: () => {
            console.log(LOG_PREFIX + ' Registration Blocked', LOG_STYLE);
            return Promise.resolve(mockReg);
        },
        getRegistration: () => Promise.resolve(mockReg),
        getRegistrations: () => Promise.resolve([]),
        ready: new Promise(() => { }),
        addEventListener: () => { },
        removeEventListener: () => { },
        controller: null,
        startMessages: () => { },
        oncontrollerchange: null,
        onerror: null,
        onmessage: null
    };

    // 2. Deep Neutralization
    const neutralize = () => {
        try {
            // A. Prototype Neutralization
            if (window.ServiceWorkerContainer && window.ServiceWorkerContainer.prototype) {
                const proto = window.ServiceWorkerContainer.prototype;
                proto.register = swMock.register;
                proto.getRegistration = swMock.getRegistration;
                proto.getRegistrations = swMock.getRegistrations;
            }

            // B. Navigator Override
            if (typeof navigator !== 'undefined') {
                try {
                    // Try to define property first
                    Object.defineProperty(navigator, 'serviceWorker', {
                        get: () => swMock,
                        configurable: false,
                        enumerable: true
                    });
                } catch (e) {
                    // Fallback: Direct assignment
                    try {
                        navigator.serviceWorker = swMock;
                    } catch (e2) {
                        // Fallback: Method override
                        if (navigator.serviceWorker) {
                            navigator.serviceWorker.register = swMock.register;
                            navigator.serviceWorker.getRegistration = swMock.getRegistration;
                        }
                    }
                }
            }

            console.log(LOG_PREFIX + ' Active', LOG_STYLE);
        } catch (e) {
            // Silent fail
        }
    };

    neutralize();

    // 3. Global Error Suppression
    const isSWError = (msg) => {
        if (!msg) return false;
        const s = msg.toString().toLowerCase();
        return s.includes('serviceworker') ||
            s.includes('invalidstateerror') ||
            s.includes('failed to register') ||
            s.includes('securityerror');
    };

    const handler = (event) => {
        const msg = event.message || (event.reason && (event.reason.message || event.reason)) || "";
        if (isSWError(msg)) {
            event.preventDefault();
            event.stopPropagation();
            return true;
        }
    };

    window.addEventListener('error', handler, true);
    window.addEventListener('unhandledrejection', handler, true);

})();
