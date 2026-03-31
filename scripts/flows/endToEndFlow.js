import {group, sleep} from 'k6';
import {PERFORMANCE_PROFILES} from '../../config/options.js';
import {getBanners} from '../../utils/api/getBanners.js';
import {getListPartner} from '../../utils/api/getListPartner.js';
import {getCollections} from '../../utils/api/getCollections.js';
import {getFlashSale} from '../../utils/api/getFlashSale.js';
import {getBlockVouchers} from '../../utils/api/getBlockVouchers.js';
import {getListVouchers} from '../../utils/api/getListVouchers.js';
import {createOrder} from '../../utils/api/createOrder.js';
import {payOrder} from '../../utils/api/payOrder.js';

export const options = PERFORMANCE_PROFILES.ACTION_API;

export default function() {
    group('voucher end-to-end flow', function() {
        getBanners();
        sleep(1);

        getListPartner();
        sleep(1);

        getCollections();
        sleep(1);

        getFlashSale();
        sleep(1);

        getBlockVouchers();
        sleep(1);

        getListVouchers();
        sleep(1);

        createOrder();
        sleep(1);

        payOrder();
    });
}