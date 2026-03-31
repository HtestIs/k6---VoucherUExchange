import {SharedArray} from 'k6/data';
import papaparse from 'https://jslib.k6.io/papaparse/5.1.1/index.js';

const tokenRows = new SharedArray('tokens', function() {
    return papaparse.parse(open('../data/tokens.csv'), {
        header: true,
        skipEmptyLines: true,
    }).data;
});

export function getToken() {
    if (!tokenRows.length) {
        throw new Error('No tokens available in the CSV file');
    }
    const row = tokenRows[(__VU - 1) % tokenRows.length];
    if (!row.token) {
        throw new Error(`Token is missing in row ${__VU}: ${JSON.stringify(row)}`);
    }
    return row.token;
}

export function getAuthHeaders() {
    const token = getToken();
    return {
        headers: {
        // Authorization: `Bearer ${token}`,
        'Authorization': `Token udP0JJnU5zewX2s2`,
        'Content-Type': 'application/json',
        },
    };
}