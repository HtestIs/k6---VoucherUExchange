import { PERFORMANCE_PROFILES } from '../../config/options.js';
import { getFlashSale } from '../../utils/api/getFlashSale.js';

export const options = PERFORMANCE_PROFILES.LIST_API;

export default function() {
    getFlashSale();
}