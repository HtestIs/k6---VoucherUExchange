import http from 'k6/http';
import {check} from 'k6';
import {ENV, requireEnvValue} from '../../config/env.js';
import {getAuthHeaders} from '../../config/auth.js';

export function getListPartner() {
    const params = getAuthHeaders();
    const baseUrl = requireEnvValue(ENV.BASE_URL, 'BASE_URL');
    const endpoint = requireEnvValue(ENV.ENDPOINTS.GET_LIST_PARTNER, 'ENDPOINTS.GET_LIST_PARTNER');
    const res = http.get(`${baseUrl}${endpoint}`, params);

    check(res, {
        'status is 200': (response) => response.status === 200,
    });

    return res;
}

export default getListPartner;