import { PERFORMANCE_PROFILES } from '../../config/options.js';
import { getBanners } from '../../utils/api/getBanners.js';

export const options = PERFORMANCE_PROFILES.LIST_API;

export default function() {
    getBanners();
}