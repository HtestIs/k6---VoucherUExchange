import http from 'k6/http';
import {check} from 'k6';
import {ENV, requireEnvValue} from '../../config/env.js';
import {getAuthHeaders} from '../../config/auth.js';

export function createOrder(payload = {}) {
    const params = getAuthHeaders();
    const baseUrl = requireEnvValue(ENV.BASE_URL, 'BASE_URL');
    const endpoint = requireEnvValue(ENV.ENDPOINTS.CREATE_ORDER, 'ENDPOINTS.CREATE_ORDER');
    const requestBody = JSON.stringify(payload);
    const res = http.post(`${baseUrl}${endpoint}`, requestBody, params);

    check(res, {
        'status is 200 or 201': (response) => response.status === 200 || response.status === 201,
    });

    return res;
}

export default createOrder;