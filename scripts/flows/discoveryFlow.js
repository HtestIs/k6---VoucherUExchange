import {group, sleep} from 'k6';
import {PERFORMANCE_PROFILES} from '../../config/options.js';
import {getBanners} from '../../utils/api/getBanners.js';
import {getListPartner} from '../../utils/api/getListPartner.js';
import {getCollections} from '../../utils/api/getCollections.js';
import {getFlashSale} from '../../utils/api/getFlashSale.js';

export const options = PERFORMANCE_PROFILES.LIST_API;

export default function() {
    group('voucher discovery flow', function() {
        getBanners();
        sleep(1);

        getListPartner();
        sleep(1);

        getCollections();
        sleep(1);

        getFlashSale();
    });
}