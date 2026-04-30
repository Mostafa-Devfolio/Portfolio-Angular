import { Component } from '@angular/core';
import { Header } from "./shared/header/header";
import { RouterOutlet } from '@angular/router';
import { Footer } from "./shared/footer/footer";

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, Header, Footer],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {}
