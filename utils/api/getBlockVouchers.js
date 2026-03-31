import http from 'k6/http';
import {check} from 'k6';
import {ENV, requireEnvValue} from '../../config/env.js';
import {getAuthHeaders} from '../../config/auth.js';

export function getBlockVouchers() {
    const params = getAuthHeaders();
    const baseUrl = requireEnvValue(ENV.BASE_URL, 'BASE_URL');
    const endpoint = requireEnvValue(ENV.ENDPOINTS.GET_BLOCK_VOUCHERS, 'ENDPOINTS.GET_BLOCK_VOUCHERS');
    const res = http.get(`${baseUrl}${endpoint}`, params);

    check(res, {
        'status is 200': (response) => response.status === 200,
    });

    return res;
}

export default getBlockVouchers;