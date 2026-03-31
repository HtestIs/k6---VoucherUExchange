import { SharedArray } from 'k6/data';
import papaparse from 'https://jslib.k6.io/papaparse/5.1.1/index.js';

// BASE URL
//####################################################################
export const BASE_URL = 'base_url'; //####
//####################################################################

//
export const options = {
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<1500'],
  },
};
const tokenRow = new SharedArray('token', function () {
    return papaparse.parse(open('./data/token.csv'), {
        header: true,
        skipEmptyLines: true, 
    }).data;
});
export function getTokenByVU(){
    const row = tokenRow[(__VU - 1) % tokenRow.length];
    return row.token;
}