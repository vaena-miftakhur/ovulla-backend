import 'dotenv/config';
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { Users } from './users/entities/users-entity.js';
import { Administrators } from './administrators/entities/administrators-entity.js';
import { Modes } from './modes/entities/modes-entity.js';
import { UsersModule } from './users/users.module.js';
import { AdministratorsModule } from './administrators/administrators.module.js';
import { ModesModule } from './modes/modes.module.js';
import { KbModule } from './kb/kb.module.js';
import { QuestionsModule } from './questions/questions.module.js';
import { TransactionsModule } from './transactions/transactions.module.js';
import { TransactionsDetailModule } from './transactions/transactions-detail.module.js';
import { RecommendationTransactionsDetailModule } from './transactions/recommendation-transactions-detail.module.js';
import { StoryModule } from './story/story.module.js';
import { PhaseModule } from './phase/phase.module.js';
import { Kb } from './kb/entities/kb-entities.js';
import { Questions } from './questions/entities/questions-entity.js';
import { Transactions } from './transactions/entities/transactions-entity.js';
import { Phase } from './phase/entities/phase-entity.js';
import { TransactionsDetail } from './transactions/entities/transactions-detail-entity.js';
import { RecommendationTransactionsDetail } from './transactions/entities/recommendation-transactions-detail-entity.js';
import { AuthModule } from './auth/auth.module.js';
import { RefreshToken } from './auth/entities/refresh-token.entity.js';
import { CategoryStoryModule } from './category-story/category-story.module.js';
import { CategoryStory } from './category-story/entities/category-story-entity.js';
import { Story } from './story/entities/story-entity.js';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '5432', 10),
      username: process.env.DB_USER,
      password: process.env.DB_PASS,
      database: process.env.DB_NAME,
      entities: [
        Users,
        Administrators,
        Modes,
        Kb,
        Questions,
        Transactions,
        TransactionsDetail,
        RecommendationTransactionsDetail,
        Phase,
        RefreshToken,
        Story,
        CategoryStory
      ],
      synchronize: true,
    }),
    UsersModule,
    AdministratorsModule,
    ModesModule,
    KbModule,
    QuestionsModule,
    TransactionsModule,
    TransactionsDetailModule,
    RecommendationTransactionsDetailModule,
    StoryModule,
    PhaseModule,
    AuthModule,
    CategoryStoryModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}