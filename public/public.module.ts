/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { PublicController } from './public.controller';
import { StaticPlacesService } from '../admin/services/static.places.service';
import { AboutusService } from '../admin/services/aboutUs.service';
import { GalleryService } from '../admin/services/gallery.service';
import { ToursService } from '../admin/services/tours.service';
import { TipsService } from '../admin/services/tips.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StaticPlaces } from '../entities/StaticPlaces';
import { Aboutus } from '../entities/Aboutus';
import { Gallery } from '../entities/Gallery';
import { Tours } from '../entities/Tours';
import { Tips } from '../entities/Tips';
import { Images } from '../entities/Images';
import { ImageController } from './image.controller';
import { ImagesService } from './image.service';
import { Mails } from '../entities/Mails';
import { MailsService } from '../admin/services/mails.service';
import { Admin } from '../entities/Admin';

@Module({
  controllers: [PublicController,ImageController],
  providers:[StaticPlacesService,AboutusService,GalleryService,ToursService,TipsService,ImagesService,MailsService],
  imports:[TypeOrmModule.forFeature([StaticPlaces,Aboutus,Gallery,Tours,Tips,Images,Mails,Admin])]
})
export class PublicModule {}
