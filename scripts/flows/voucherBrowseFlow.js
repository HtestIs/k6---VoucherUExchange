import {group, sleep} from 'k6';
import {PERFORMANCE_PROFILES} from '../../config/options.js';
import {myVoucher} from '../../utils/api/myVoucher.js';
import {getBlockVouchers} from '../../utils/api/getBlockVouchers.js';
import {getListVouchers} from '../../utils/api/getListVouchers.js';

export const options = PERFORMANCE_PROFILES.LIST_API;

export default function() {
    group('voucher browse flow', function() {
        myVoucher();
        sleep(1);

        getBlockVouchers();
        sleep(1);

        getListVouchers();
    });
}