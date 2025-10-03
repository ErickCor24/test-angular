import { authGuardGuard } from "../../core/guards/auth-guard-guard";
import { LoginUser } from "./login-user/login-user";
import { UserList } from "./user-list/user-list";

export const userRoutes = [

  { path: 'list', component: UserList },
  { path: 'login', component: LoginUser },

];