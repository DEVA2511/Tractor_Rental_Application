import { Routes } from '@angular/router';
import { UserProfileComponent } from './user-profile/user-profile.component';
import { AboutComponent } from './about/about.component';

export const routes: Routes = [
{ path: '', component: AboutComponent },
{ path: 'user-profile', component: UserProfileComponent },
];
