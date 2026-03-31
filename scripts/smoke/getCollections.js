import { PERFORMANCE_PROFILES } from '../../config/options.js';
import { getCollections } from '../../utils/api/getCollections.js';

export const options = PERFORMANCE_PROFILES.LIST_API;

export default function() {
    getCollections();
}