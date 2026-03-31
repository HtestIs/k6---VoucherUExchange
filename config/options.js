export const PERFORMANCE_PROFILES ={
    LIST_API:{
        scenarios: {
            list_api_tps_50:{
                executor: 'constant-arrival-rate',
                    rate: 50,
                    timeUnit: "1s",
                    duration: "30s",
                    preAllocatedVUs: 20,
                    maxVUs: 100,
                },
            },
            threshholds: {
                http_req_failed: ['rate<0.001'], // http errors should be less than 0.1%
                http_req_duration: ['avg<200','p(99.5)<300'],
            },
        },
    ACTION_API:{
        scenarios: {
            action_api_tps_20:{
                executor: 'constant-arrival-rate',
                    rate: 20,
                    timeUnit: "1s",
                    duration: "1m",
                    preAllocatedVUs: 10,
                    maxVUs: 50,
                },
            },
            threshholds: {
                http_req_failed: ['rate<0.001'], // http errors should be less than 0.1%
                http_req_duration: ['avg<400','p(99.5)<300'],
            },
        },
    }
