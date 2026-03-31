import { PERFORMANCE_PROFILES } from '../../config/options.js';
import { getListVouchers } from '../../utils/api/getListVouchers.js';

export const options = PERFORMANCE_PROFILES.LIST_API;

export default function() {
    getListVouchers();
}