import {normalConfig} from '../src/data/configs';
test('home config contains supported renderer sections',()=>{const supported=['hero_banner','category_chips','quick_actions','doctor_carousel','offer_strip','service_grid'];expect(normalConfig.sections.every(s=>supported.includes(s.type))).toBe(true);});
