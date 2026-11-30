import {
  Controller,
  Get,
  UseGuards,
  Version,
} from '@nestjs/common';

import {
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';

import { JwtAuthGuard }
  from '../../../infrastructure/security/guards/jwt-auth.guard';

import { RolesGuard }
  from '../../../infrastructure/security/guards/roles.guard';

import { CurrentUser }
  from '../../../shared/decorators/current-user.decorator';

import { Roles }
  from '../../../shared/decorators/roles.decorator';

import { UserRole }
  from '../../../domain/user/enums/user-role.enum';

import { GetDashboardSummaryUseCase }
  from '../../../application/dashboard/use-cases/get-dashboard-summary.use-case';

import { DashboardSummaryDto }
  from './dto/dashboard-summary.dto';

@ApiTags('Dashboard')
@Controller('dashboard')
export class DashboardController {

  constructor(
    private readonly getDashboardSummaryUseCase:
    GetDashboardSummaryUseCase,
  ) {}

  @Get('summary')
  @Version('1')

  @UseGuards(
    JwtAuthGuard,
    RolesGuard,
  )

  @Roles(

    UserRole.SUPER_ADMIN,

    UserRole.OWNER,

    UserRole.MANAGER,

  )

  @ApiBearerAuth()

  @ApiOperation({
    summary:
      'Dashboard summary',
  })

  @ApiOkResponse({
    type:
    DashboardSummaryDto,
  })

  summary(

    @CurrentUser()
    currentUser: any,

  ) {

    return this
      .getDashboardSummaryUseCase
      .execute(
        currentUser,
      );

  }

}