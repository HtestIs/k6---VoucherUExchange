import { PERFORMANCE_PROFILES } from '../../config/options.js';
import { createOrder } from '../../utils/api/createOrder.js';
import { generateSummary } from '../../utils/summary.js';

export const options = PERFORMANCE_PROFILES.ACTION_API;

export default function() {
    createOrder();   
}
export function handleSummary(data) {
    return generateSummary(data);
}