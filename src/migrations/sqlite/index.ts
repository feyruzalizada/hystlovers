import * as migration_20260928_154142_initial from './20260928_154142_initial';
import * as migration_20260928_154235_orderable_rows from './20260928_154235_orderable_rows';
import * as migration_20260928_155352_media_prefix from './20260928_155352_media_prefix';
import * as migration_20260929_141307_localized_slides from './20260929_141307_localized_slides';
import * as migration_20261010_081250_localized_contact from './20261010_081250_localized_contact';
import * as migration_20261017_151424_brand_block from './20261017_151424_brand_block';
import * as migration_20261019_195227_localized_item from './20261019_195227_localized_item';
import * as migration_20261019_200553_brand_announcement from './20261019_200553_brand_announcement';
import * as migration_20261028_100636_customer_admin_fields from './20261028_100636_customer_admin_fields';
import * as migration_20261029_171412_filter_colors from './20261029_171412_filter_colors';
import * as migration_20261029_215459_filter_fabrics from './20261029_215459_filter_fabrics';
import * as migration_20261029_225426_admin_parity_forms from './20261029_225426_admin_parity_forms';
import * as migration_20261031_104803_page_banners from './20261031_104803_page_banners';
import * as migration_20261031_124325_poster_sizes from './20261031_124325_poster_sizes';
import * as migration_20261106_011622_payload_3_93 from './20261106_011622_payload_3_93';
import * as migration_20261106_160453_size_guide from './20261106_160453_size_guide';
import * as migration_20261106_163731_image_border from './20261106_163731_image_border';
import * as migration_20261106_164839_slide_video from './20261106_164839_slide_video';
import * as migration_20261106_171920_background_audio from './20261106_171920_background_audio';
import * as migration_20261109_101153_kapital_payment from './20261109_101153_kapital_payment';
import * as migration_20261209_120914_signup_popup from './20261209_120914_signup_popup';

export const migrations = [
  {
    up: migration_20260928_154142_initial.up,
    down: migration_20260928_154142_initial.down,
    name: '20260928_154142_initial',
  },
  {
    up: migration_20260928_154235_orderable_rows.up,
    down: migration_20260928_154235_orderable_rows.down,
    name: '20260928_154235_orderable_rows',
  },
  {
    up: migration_20260928_155352_media_prefix.up,
    down: migration_20260928_155352_media_prefix.down,
    name: '20260928_155352_media_prefix',
  },
  {
    up: migration_20260929_141307_localized_slides.up,
    down: migration_20260929_141307_localized_slides.down,
    name: '20260929_141307_localized_slides',
  },
  {
    up: migration_20261010_081250_localized_contact.up,
    down: migration_20261010_081250_localized_contact.down,
    name: '20261010_081250_localized_contact',
  },
  {
    up: migration_20261017_151424_brand_block.up,
    down: migration_20261017_151424_brand_block.down,
    name: '20261017_151424_brand_block',
  },
  {
    up: migration_20261019_195227_localized_item.up,
    down: migration_20261019_195227_localized_item.down,
    name: '20261019_195227_localized_item',
  },
  {
    up: migration_20261019_200553_brand_announcement.up,
    down: migration_20261019_200553_brand_announcement.down,
    name: '20261019_200553_brand_announcement',
  },
  {
    up: migration_20261028_100636_customer_admin_fields.up,
    down: migration_20261028_100636_customer_admin_fields.down,
    name: '20261028_100636_customer_admin_fields',
  },
  {
    up: migration_20261029_171412_filter_colors.up,
    down: migration_20261029_171412_filter_colors.down,
    name: '20261029_171412_filter_colors',
  },
  {
    up: migration_20261029_215459_filter_fabrics.up,
    down: migration_20261029_215459_filter_fabrics.down,
    name: '20261029_215459_filter_fabrics',
  },
  {
    up: migration_20261029_225426_admin_parity_forms.up,
    down: migration_20261029_225426_admin_parity_forms.down,
    name: '20261029_225426_admin_parity_forms',
  },
  {
    up: migration_20261031_104803_page_banners.up,
    down: migration_20261031_104803_page_banners.down,
    name: '20261031_104803_page_banners',
  },
  {
    up: migration_20261031_124325_poster_sizes.up,
    down: migration_20261031_124325_poster_sizes.down,
    name: '20261031_124325_poster_sizes',
  },
  {
    up: migration_20261106_011622_payload_3_93.up,
    down: migration_20261106_011622_payload_3_93.down,
    name: '20261106_011622_payload_3_93',
  },
  {
    up: migration_20261106_160453_size_guide.up,
    down: migration_20261106_160453_size_guide.down,
    name: '20261106_160453_size_guide',
  },
  {
    up: migration_20261106_163731_image_border.up,
    down: migration_20261106_163731_image_border.down,
    name: '20261106_163731_image_border',
  },
  {
    up: migration_20261106_164839_slide_video.up,
    down: migration_20261106_164839_slide_video.down,
    name: '20261106_164839_slide_video',
  },
  {
    up: migration_20261106_171920_background_audio.up,
    down: migration_20261106_171920_background_audio.down,
    name: '20261106_171920_background_audio',
  },
  {
    up: migration_20261109_101153_kapital_payment.up,
    down: migration_20261109_101153_kapital_payment.down,
    name: '20261109_101153_kapital_payment',
  },
  {
    up: migration_20261209_120914_signup_popup.up,
    down: migration_20261209_120914_signup_popup.down,
    name: '20261209_120914_signup_popup'
  },
];
