import * as enums from "../enums/index.js";

export interface AuthUserBase {
  uid: string;
  firstName: string;
  lastName: string;
  email: string;
  partnerUid?: string;
}

export interface AuthUser extends AuthUserBase {
  userType: string;
  status: enums.UserStatus | enums.AdminUserStatus | enums.PartnerUserStatus;
}
