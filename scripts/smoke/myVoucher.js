import { PERFORMANCE_PROFILES } from '../../config/options.js';
import { myVoucher } from '../../utils/api/myVoucher.js';

export const options = PERFORMANCE_PROFILES.LIST_API;

export default function() {
    myVoucher();
}