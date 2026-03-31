import { PERFORMANCE_PROFILES } from '../../config/options.js';
import { getBlockVouchers } from '../../utils/api/getBlockVouchers.js';

export const options = PERFORMANCE_PROFILES.LIST_API;

export default function() {
    getBlockVouchers();
}