import { Global, Module } from '@nestjs/common';
import { AuditService } from './audit.service';
import { NotificationsService } from './notifications.service';
import { AccessService } from './access.service';

@Global()
@Module({ providers: [AuditService, NotificationsService, AccessService], exports: [AuditService, NotificationsService, AccessService] })
export class CoreModule {}
