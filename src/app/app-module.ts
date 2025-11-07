import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { provideHttpClient } from '@angular/common/http';
import { Personasapi } from './components/personasapi/personasapi';
import { ServicePersonas } from './services/service-personas';
import { Personasstandalone } from './components/personasstandalone/personasstandalone';

@NgModule({
  declarations: [App, Personasapi],
  imports: [BrowserModule, AppRoutingModule, Personasstandalone],
  providers: [provideBrowserGlobalErrorListeners(), ServicePersonas, provideHttpClient()],
  bootstrap: [App],
})
export class AppModule {}
