import {group, sleep} from 'k6';
import {PERFORMANCE_PROFILES} from '../../config/options.js';
import {createOrder} from '../../utils/api/createOrder.js';
import {payOrder} from '../../utils/api/payOrder.js';

export const options = PERFORMANCE_PROFILES.ACTION_API;

export default function() {
    group('voucher purchase flow', function() {
        createOrder();
        sleep(1);
        payOrder();
    });
}