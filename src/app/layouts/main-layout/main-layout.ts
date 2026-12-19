import { Component, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink , RouterLinkActive, RouterOutlet} from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet, MatButtonModule, RouterLink, MatIconModule , RouterLinkActive],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.scss',
})
export class MainLayout {
  isSidebarCollapsed=signal(false);


  toggleSidebar():void{
     this.isSidebarCollapsed.update((collapsed)=>!collapsed);
  }


}
