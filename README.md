start--npm run start:devRedis (Cache)         RAM (Memory)   Extremely Fast    Temporary (Usually has an expiration time)

caching -- async createUser(createUserData: CreateUserDto) {

// 1. Save ONLY the fields that exist in schema.prisma to the databaseconst user = await this.prisma.user.create({data: {name: createUserData.name, // Use your DTO here instead of hardcoding!email: createUserData.email,}});    // 2. Create the message you want to store in Redis later    const cacheMessage = "Welcome to the application!, this message show in computer caching redis in RAM memory";    // 3. Return both the new database user AND your cache message    return {      user: user,      redisPayload: cacheMessage    };}Generate a Module: nest g module QueueGenerate a Controller: nest g controller QueueGenerate a Service: nest g service Queue

# **What is Redis?**

Redis is a **fast in-memory database**.

It stores data in RAM, so reading/writing data is extremely fast.

- Redis **cache stores temporary data in memory to make application faster**
- **Redis stores data in RAM (memory)**
- **Redis = temporary fast memory storage**

People use Redis for:

- Caching data
- Storing sessions/login tokens
- Queue systems
- Real-time apps
- Temporary data

#     **What is Queue?**

A **Queue** is like a **waiting line**.

Example:

User request → Queue → Worker processes it later

Instead of doing heavy work immediately, we put tasks into a queue and process them in the background.

#    **Scheduling tasks with @nestjs/schedule**

In NestJS, the @nestjs/schedule **package is a built-in tool** that **allows you to automate tasks** (like **sending emails** or **cleaning databases**) by **running code at specific times or intervals.**

**1\. Setup**

To use scheduling, you must install the package and register it in your root module.

**Install: Run npm install --save @nestjs/schedule in your terminal.**

**Register: In your AppModule,** import ScheduleModule and call .forRoot()

**Example code -** 

import { Module } from '@nestjs/common';

import { ScheduleModule } from '@nestjs/schedule';

@Module({

  imports: \[ScheduleModule.forRoot()\],

})

export class AppModule {}

**3\. Basic Scheduling Decorators**

You can schedule tasks by adding decorators to methods within any Injectable service class. 

**@Cron()**: Runs at a specific time defined by a cron expression (e.g., every midnight or every 10 minutes).

**@Interval():** Runs repeatedly after a fixed number of milliseconds (e.g., every 5000ms).

**@Timeout():** Runs once after a specific delay when the application starts.

Code 

import { Injectable, Logger } from '@nestjs/common';

import { Cron } from '@nestjs/schedule';

**@Injectable()**

export class TasksService {

  private readonly logger = new Logger(TasksService.name);

  **@Cron('45 \* \* \* \* \*')**

  handleCron() {

    this.logger.debug('Called when the current second is 45');   } }

**IMP**

\* \* \* \* \* \*

| | | | | |

| | | | | day of week

| | | | months

| | | day of month

| | hours

| minutes

seconds (optional)
