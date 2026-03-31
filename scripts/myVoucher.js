import http from 'k6/http';
import { check,sleep } from 'k6';
import { BASE_URL,options } from './config.js';

export { options };
export default function () {
    const token = getTokenByVU();
    const params = {
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
        },
    }
    const res = http.get(`${BASE_URL}/api/voucher/get-list-voucher`, params);
    check(res, 
        {
            'status is 200': (r) => r.status === 200,
            'response time is less than 1500ms': (r) => r.timings.duration < 1500,
        }
    );
    sleep(1);  
}