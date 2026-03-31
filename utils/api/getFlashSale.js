import http from 'k6/http';
import {check} from 'k6';
import {ENV, requireEnvValue} from '../../config/env.js';
import {getAuthHeaders} from '../../config/auth.js';

export function getFlashSale() {
    const params = getAuthHeaders();
    const baseUrl = requireEnvValue(ENV.BASE_URL, 'BASE_URL');
    const endpoint = requireEnvValue(ENV.ENDPOINTS.GET_FLASH_SALE, 'ENDPOINTS.GET_FLASH_SALE');
    const res = http.get(`${baseUrl}${endpoint}`, params);

    check(res, {
        'status is 200': (response) => response.status === 200,
    });

    return res;
}

export default getFlashSale;