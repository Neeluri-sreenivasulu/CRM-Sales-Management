import { Component, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink , RouterOutlet} from '@angular/router';

@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet, MatButtonModule, RouterLink],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.scss',
})
export class MainLayout {
  isSidebarCollapsed=signal(false);


  toggleSidebar():void{
     this.isSidebarCollapsed.update((collapsed)=>!collapsed)
  }


}
