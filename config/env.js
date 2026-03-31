export const ENV = {
    BASE_URL: 'https://quickpizza.grafana.com',
    // `${ENV.BASE_URL}${ENV.ENDPOINTS.MY_VOUCHER}`
    ENDPOINTS:{
        GET_TOKEN: 'api/pizza',
        MY_VOUCHER: '/api/quotes',
        GET_CATEGORIES: '/api/pizza',
        GET_BANNERS: '/api/pizza',
        GET_LIST_PARTNER: '/api/pizza',
        GET_BLOCK_VOUCHERS: '/api/pizza',
        GET_COLLECTIONS: '/api/pizza',
        GET_LIST_VOUCHERS: '/api/pizza',
        GET_FLASH_SALE: '/api/pizza',
        CREATE_ORDER: '/api/pizza',
        PAY_ORDER: '/api/pizza',    
    },
};
export function requireEnvValue(value, name) {
    if (!value) {
        throw new Error(`${name} environment variable is required but not set.`);
    }
    return value;
}