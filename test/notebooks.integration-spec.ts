import { Test, TestingModule } from '@nestjs/testing';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NotebooksService } from '../src/notebooks/notebooks.service';
import { NotebooksController } from '../src/notebooks/notebooks.controller';
import { Notebook } from '../src/notebooks/entities/notebook.entity';

describe('Notebooks Integration', () => {
  let controller: NotebooksController;
  let service: NotebooksService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [
        TypeOrmModule.forRoot({
          type: 'sqlite',
          database: ':memory:',
          entities: [Notebook],
          synchronize: true,
        }),
        TypeOrmModule.forFeature([Notebook]),
      ],
      controllers: [NotebooksController],
      providers: [NotebooksService],
    }).compile();

    controller = module.get<NotebooksController>(NotebooksController);
    service = module.get<NotebooksService>(NotebooksService);
  });

  it('should insert and fetch notebooks', async () => {
    await controller.create({ title: 'Integration Test', content: 'Works!' });
    const result = await controller.findAll();
    expect(result.length).toBe(1);
    expect(result[0].title).toBe('Integration Test');
  });
});
