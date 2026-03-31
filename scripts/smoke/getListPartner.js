import { PERFORMANCE_PROFILES } from '../../config/options.js';
import { getListPartner } from '../../utils/api/getListPartner.js';

export const options = PERFORMANCE_PROFILES.LIST_API;

export default function() {
    getListPartner();
}