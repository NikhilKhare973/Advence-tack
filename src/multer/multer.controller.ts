import {
  Controller,
  Post,
  UploadedFile,
  UploadedFiles,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';

import { FileInterceptor, FilesInterceptor } from '@nestjs/platform-express';

import { diskStorage } from 'multer';
import { extname } from 'path';

import { ApiTags, ApiBearerAuth, ApiConsumes, ApiBody } from '@nestjs/swagger';

import { AuthGuard } from '../user/auth.guard';

@ApiTags('Multer')
@Controller('multer')
export class MulterController {
  @ApiBearerAuth()
  @UseGuards(AuthGuard)
  @Post('file')
  @ApiConsumes('multipart/form-data') // tell swigger we sending files
  // button
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: {
          type: 'string',
          format: 'binary',
        },
      },
    },
  })

  // Handle file upload using Multer
  @UseInterceptors(
    // single
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './uploads',

        filename: (req, file, callback) => {
          const uniqueName =
            Date.now() + '-' + Math.round(Math.random() * 1000);

          // Get file extension (.png, .jpg, etc.)
          const fileExtension = extname(file.originalname);

          const finalName = file.fieldname + '-' + uniqueName + fileExtension;

          callback(null, finalName);
        },
      }),
    }),

    // multiple
    // FilesInterceptor('file', 3),
  )

  // single
  uploadFile(@UploadedFile() file: Express.Multer.File) {
    console.log(file);

    // multiple
    //   uploadFiles(@UploadedFiles() files: Express.Multer.File[]) {
    //     console.log(files);

    return {
      message: 'File uploaded successfully',

      //single
      filename: file.filename,
      path: file.path,

      // multiples
      //   totalFiles: files.length,
      //   files,
    };
  }
}

// for multiples

// @Post('multiple')

// @ApiConsumes('multipart/form-data')

// @ApiBody({
//   schema: {
//     type: 'object',
//     properties: {
//       files: {
//         type: 'array',
//         items: {
//           type: 'string',
//           format: 'binary',
//         },
//       },
//     },
//   },
// })

// @UseInterceptors(FilesInterceptor('files', 5))

// uploadFiles(@UploadedFiles() files: Express.Multer.File[]) {
//   return files;
// }
