import http from 'k6/http';
import {check} from 'k6';
import {ENV, requireEnvValue} from '../../config/env.js';
import {getAuthHeaders} from '../../config/auth.js';

export function payOrder(payload = {}) {
    const params = getAuthHeaders();
    const baseUrl = requireEnvValue(ENV.BASE_URL, 'BASE_URL');
    const endpoint = requireEnvValue(ENV.ENDPOINTS.PAY_ORDER, 'ENDPOINTS.PAY_ORDER');
    const requestBody = JSON.stringify(payload);
    const res = http.post(`${baseUrl}${endpoint}`, requestBody, params);

    check(res, {
        'status is 200 or 201': (response) => response.status === 200 || response.status === 201,
    });

    return res;
}

export default payOrder;