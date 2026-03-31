import { PERFORMANCE_PROFILES } from '../../config/options.js';
import { payOrder } from '../../utils/api/payOrder.js';

export const options = PERFORMANCE_PROFILES.ACTION_API;

export default function() {
    payOrder();
}