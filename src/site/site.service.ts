import { Injectable } from '@nestjs/common';
import { siteData, type SiteViewModel } from './site.data';

export type { NavLink, Region, SiteViewModel } from './site.data';

@Injectable()
export class SiteService {
  getHomeViewModel(): SiteViewModel {
    return siteData;
  }
}
